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
import { appointmentApi } from "../redux/api/appointmentApi";
import { useGetUserQuery } from "../redux/api/authApi";
import { useGetNotificationPreferencesQuery } from "../redux/api/notificationPreferenceApi";
import { useRole } from "./useRole";
import type { AppDispatch } from "../redux/store";

const NOTIFICATION_TYPES = {
  DIAGNOSIS_READY: "App\\Notifications\\DiagnosisReadyNotification",
  APPOINTMENT_REMINDER: "App\\Notifications\\AppointmentReminderNotification",
  APPOINTMENT_NOTE_READY: "App\\Notifications\\AppointmentNoteReadyNotification",
} as const;

const isAppointmentNoteReady = (type: string | undefined) =>
  type === NOTIFICATION_TYPES.APPOINTMENT_NOTE_READY ||
  type === "appointment_note_ready" ||
  (typeof type === "string" && type.includes("AppointmentNote"));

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

const cleanupEcho = (echo: Echo<"reverb"> | null, channelName?: string) => {
  if (!echo) return;

  const state = (echo as any)?.connector?.pusher?.connection?.state;

  if (channelName && state === "connected") {
    echo.leave(channelName);
    window.setTimeout(() => echo.disconnect(), 0);
    return;
  }

  echo.disconnect();
  if (channelName) {
    echo.leave(channelName);
  }
};

export const useNotifications = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isDentist } = useRole();
  const { data: user } = useGetUserQuery();
  const { data, isLoading } = useGetNotificationsQuery();
  const { data: preferences } = useGetNotificationPreferencesQuery(undefined, {
    skip: !isDentist,
  });
  const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead] = useMarkAllAsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  const echoRef = useRef<Echo<"reverb"> | null>(null);
  const channelNameRef = useRef<string | undefined>(undefined);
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

    const channelName = `user.${user.id}`;
    cleanupEcho(echoRef.current, channelNameRef.current);
    echoRef.current = null;
    channelNameRef.current = undefined;

    const echo = createEcho(token);
    echoRef.current = echo;
    channelNameRef.current = channelName;

    echo.private(channelName).notification((notification: any) => {
      const prefs = preferencesRef.current;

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
      if (notification.diagnosis_id != null) {
        dispatch(radiographApi.util.invalidateTags(["Radiograph"]));
        dispatch(
          diagnosisApi.util.invalidateTags([
            { type: "Diagnosis", id: Number(notification.diagnosis_id) },
          ]),
        );
      }

      if (isAppointmentNoteReady(notification.type)) {
        dispatch(appointmentApi.util.invalidateTags(["Appointment"]));
        if (notification.appointment_id != null) {
          dispatch(
            appointmentApi.util.invalidateTags([
              {
                type: "AppointmentNote",
                id: Number(notification.appointment_id),
              },
            ]),
          );
        }
      }
    });

    return () => {
      cleanupEcho(echo, channelName);
      if (echoRef.current === echo) {
        echoRef.current = null;
        channelNameRef.current = undefined;
      }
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
