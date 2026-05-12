import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { ENDPOINTS } from "../../config/constants/endpoints";

export interface NotificationPreferences {
  id: number;
  user_id: number;
  diagnosis_ready: boolean;
  appointment: boolean;
  show_badge_count: boolean;
  sound_alerts: boolean;
}

export const notificationPreferenceApi = createApi({
  reducerPath: "notificationPreferenceApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["NotificationPreferences"],
  endpoints: (builder) => ({
    getNotificationPreferences: builder.query<NotificationPreferences, void>({
      query: () => ({
        url: ENDPOINTS.NOTIFICATION_PREFERENCES.GET,
        method: "GET",
      }),
      providesTags: ["NotificationPreferences"],
    }),
    updateNotificationPreferences: builder.mutation<
      NotificationPreferences,
      Partial<Omit<NotificationPreferences, "id" | "user_id">>
    >({
      query: (data) => ({
        url: ENDPOINTS.NOTIFICATION_PREFERENCES.UPDATE,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["NotificationPreferences"],
    }),
  }),
});

export const {
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} = notificationPreferenceApi;
