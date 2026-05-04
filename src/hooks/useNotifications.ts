import { useEffect, useRef } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { useDispatch } from "react-redux";
import { STORAGE_KEYS } from "../config/constants/storageKeys";
import { notificationApi, useGetNotificationsQuery, useMarkAsReadMutation, useMarkAllAsReadMutation, useDeleteNotificationMutation } from "../redux/api/notificationApi";
import { useGetUserQuery } from "../redux/api/authApi";
import { useGetNotificationPreferencesQuery } from "../redux/api/notificationPreferenceApi";
import type { AppDispatch } from "../redux/store";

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
      // 👇 read from ref instead of closure — always up to date
      const prefs = preferencesRef.current;

      if (notification.type === "diagnosis_ready" && !prefs?.diagnosis_ready) return;
      if (notification.type === "low_confidence" && !prefs?.low_confidence) return;
      if (notification.type === "appointment_reminder" && !prefs?.appointment) return;

      dispatch(
        notificationApi.util.updateQueryData("getNotifications", undefined, (draft) => {
          draft.data.unshift({
            id: notification.id ?? crypto.randomUUID(),
            type: notification.type,
            read_at: null,
            created_at: new Date().toISOString(),
            data: {
              type: notification.type,
              title: notification.title,
              body: notification.body,
              action_url: notification.action_url,
              diagnosis_id: notification.diagnosis_id,
              appointment_id: notification.appointment_id,
            },
          });
          draft.total += 1;
        })
      );
    });

    return () => {
      echo?.leave(`user.${user.id}`);
      echo?.disconnect();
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