import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type { NotificationPaginatedResponse } from "../../types/notification.types";

export const notificationApi = createApi({
  reducerPath: "notificationApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Notifications"],
  endpoints: (builder) => ({
    getNotifications: builder.query<NotificationPaginatedResponse, void>({
      query: () => ({ url: ENDPOINTS.NOTIFICATIONS.LIST, method: "GET" }),
      providesTags: ["Notifications"],
    }),
    markAsRead: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: ENDPOINTS.NOTIFICATIONS.MARK_READ(id),
        method: "PATCH",
      }),
      invalidatesTags: ["Notifications"],
    }),
    markAllAsRead: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ,
        method: "PATCH",
      }),
      invalidatesTags: ["Notifications"],
    }),
    deleteNotification: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: ENDPOINTS.NOTIFICATIONS.DELETE(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
  useDeleteNotificationMutation,
} = notificationApi;
