import { useEffect, useRef } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { useDispatch } from "react-redux";
import { STORAGE_KEYS } from "../config/constants/storageKeys";
import {
  notificationApi,
  useGetNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
  useDeleteNotificationMutation,
} from "../redux/api/notificationApi";
import { diagnosisApi } from "../redux/api/diagnosisApi";
import { radiographApi } from "../redux/api/radiographApi";
import { useGetUserQuery } from "../redux/api/authApi";
import { useGetNotificationPreferencesQuery } from "../redux/api/notificationPreferenceApi";
import type { AppDispatch } from "../redux/store";

// Laravel overwrites the `type` field in broadcast payloads with the notification's
// FQCN. Match against these constants instead of the short keys from toDatabase().
const NOTIFICATION_TYPES = {
  DIAGNOSIS_READY: "App\\Notifications\\DiagnosisReadyNotification",
  APPOINTMENT_REMINDER: "App\\Notifications\\AppointmentReminderNotification",
} as const;

const createEcho = (token: string): Echo<"reverb"> => {
  (window as any).Pusher = Pusher;

  return new Echo({
    broadcaster: "reverb",
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: import.meta.env.VITE_REVERB_PORT,
    wssPort: import.meta.env.VITE_REVERB_PORT,
    forceTLS: import.meta.env.VITE_REVERB_SCHEME === "https",
    enabledTransports: ["ws", "wss"],
    authEndpoint: `${import.meta.env.VITE_API_BASE_URL}/broadcasting/auth`,
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
  });
};

export const useNotifications = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data: user } = useGetUserQuery();
  const { data, isLoading } = useGetNotificationsQuery();
  const { data: preferences } = useGetNotificationPreferencesQuery();
  const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead] = useMarkAllAsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  const preferencesRef = useRef(preferences);
  useEffect(() => {
    preferencesRef.current = preferences;
  }, [preferences]);

  const notifications = data?.data ?? [];
  const unreadCount = preferences?.show_badge_count
    ? notifications.filter((n) => !n.read_at).length
    : 0;

  useEffect(() => {
    if (!user?.id) return;

    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) return;

    let echo: Echo<"reverb"> | null = createEcho(token);

    echo.private(`user.${user.id}`).notification((notification: any) => {
      const prefs = preferencesRef.current;

      // Respect user preferences — match on FQCN since Laravel overwrites `type`.
      if (
        notification.type === NOTIFICATION_TYPES.DIAGNOSIS_READY &&
        !prefs?.diagnosis_ready
      )
        return;
      
      if (
        notification.type === NOTIFICATION_TYPES.APPOINTMENT_REMINDER &&
        !prefs?.appointment
      )
        return;

      // Insert into the notifications cache so the panel updates in real time.
      dispatch(
        notificationApi.util.updateQueryData(
          "getNotifications",
          undefined,
          (draft) => {
            draft.data.unshift({
              id: notification.id ?? crypto.randomUUID(),
              type: notification.type,
              read_at: null,
              created_at: new Date().toISOString(),
              data: {
                type: notification.type,
                title: notification.title,
                body: notification.body,
                body_params: notification.body_params,
                action_url: notification.action_url,
                diagnosis_id: notification.diagnosis_id,
                appointment_id: notification.appointment_id,
                patient_id: notification.patient_id,
              },
            });
            draft.total += 1;
          },
        ),
      );

      // When the AI diagnosis completes, the backend flips the radiograph row from
      // status="pending"/diagnosisId=null to status="analyzed"/diagnosisId=<id>.
      // AIDiagnosisTab receives `diagnosisId` from PatientDetail via the Radiograph
      // list cache, so until that cache refetches the tab is passed null and the
      // diagnosis query is skipped. Invalidate Radiograph so the list refetches and
      // the tab finally subscribes to getDiagnosis. Gate on `diagnosis_id` presence
      // rather than the FQCN string — Laravel's broadcast `type` field is not always
      // the FQCN (it can be overridden in toArray()/databaseType()), and we don't
      // want a subtle string mismatch to silently skip the refetch.
      if (notification.diagnosis_id != null) {
        dispatch(radiographApi.util.invalidateTags(["Radiograph"]));
        dispatch(
          diagnosisApi.util.invalidateTags([
            { type: "Diagnosis", id: Number(notification.diagnosis_id) },
          ]),
        );
      }
    });

    return () => {
      // Read state from the underlying Pusher connector before tearing down to avoid
      // "WebSocket is already in CLOSING or CLOSED state" warnings when React StrictMode
      // double-mounts the effect in dev.
      const state = (echo as any)?.connector?.pusher?.connection?.state;
      if (state && state !== "disconnected" && state !== "disconnecting") {
        echo?.leave(`user.${user.id}`);
        echo?.disconnect();
      }
      echo = null;
    };
  }, [user?.id, dispatch]);

  return {
    notifications,
    unreadCount,
    isLoading,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
};
