import { createApi } from "@reduxjs/toolkit/query/react";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  Appointment,
  AppointmentFilters,
  AppointmentNote,
  AppointmentPayload,
  PaginatedAppointments,
} from "../../types/appointment.types";
import {
  mapAppointment,
  mapAppointmentFilters,
  mapAppointmentPayload,
  mapPaginatedAppointments,
  type RawAppointment,
  type RawPaginatedAppointments,
} from "./mappers/appointment.mapper";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { dashboardApi } from "./dashboardApi";

export const appointmentApi = createApi({
  reducerPath: "appointmentApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Appointment", "AppointmentNote", "Dashboard"],
  endpoints: (builder) => ({
    getAppointmentsByDate: builder.query<Appointment[], string>({
      query: (date) => ({
        url: ENDPOINTS.APPOINTMENTS.LIST,
        method: "GET",
        params: { date_from: date, date_to: date, per_page: 100 },
      }),
      transformResponse: (response: { data: RawPaginatedAppointments }) =>
        mapPaginatedAppointments(response.data).data,
      providesTags: ["Appointment"],
    }),
    getAppointments: builder.query<PaginatedAppointments, AppointmentFilters>({
      query: (filters) => ({
        url: ENDPOINTS.APPOINTMENTS.LIST,
        method: "GET",
        params: mapAppointmentFilters(filters),
      }),
      transformResponse: (response: { data: RawPaginatedAppointments }) =>
        mapPaginatedAppointments(response.data),
      providesTags: ["Appointment"],
    }),

    createAppointment: builder.mutation<Appointment, AppointmentPayload>({
      query: (payload) => ({
        url: ENDPOINTS.APPOINTMENTS.CREATE,
        method: "POST",
        body: mapAppointmentPayload(payload),
      }),
      transformResponse: (response: { data: RawAppointment }) =>
        mapAppointment(response.data),
      invalidatesTags: ["Appointment", "Dashboard"],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(dashboardApi.util.invalidateTags(["Dashboard"]));
        } catch {
        }
      },
    }),

    updateAppointment: builder.mutation<
      Appointment,
      { id: number; payload: AppointmentPayload }
    >({
      query: ({ id, payload }) => ({
        url: ENDPOINTS.APPOINTMENTS.UPDATE(id),
        method: "PUT",
        body: mapAppointmentPayload(payload),
      }),
      transformResponse: (response: { data: RawAppointment }) =>
        mapAppointment(response.data),
      invalidatesTags: ["Appointment"],
    }),

    getAvailableSlots: builder.query<
      { time: string; available: boolean }[],
      string
    >({
      query: (date) => ({
        url: ENDPOINTS.APPOINTMENTS.AVAILABLE_SLOTS,
        params: { date },
      }),
    }),

    deleteAppointment: builder.mutation<void, number>({
      query: (id) => ({
        url: ENDPOINTS.APPOINTMENTS.DELETE(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Appointment", "Dashboard"],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(dashboardApi.util.invalidateTags(["Dashboard"]));
        } catch {
        }
      },
    }),

    createAppointmentNote: builder.mutation<
      AppointmentNote,
      { id: number; audio: Blob; language?: string }
    >({
      query: ({ id, audio, language }) => {
        const formData = new FormData();
        formData.append("audio", audio, "recording.webm");
        if (language) formData.append("language", language);
        return {
          url: ENDPOINTS.APPOINTMENTS.NOTES(id),
          method: "POST",
          body: formData,
        };
      },
      transformResponse: (response: { data: AppointmentNote } | AppointmentNote) =>
        "data" in response && (response as { data: AppointmentNote }).data
          ? (response as { data: AppointmentNote }).data
          : (response as AppointmentNote),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "AppointmentNote", id },
      ],
    }),

    getAppointmentNote: builder.query<AppointmentNote, number>({
      query: (id) => ({
        url: ENDPOINTS.APPOINTMENTS.NOTES(id),
        method: "GET",
      }),
      transformResponse: (response: { data: AppointmentNote }) => response.data,
      providesTags: (_result, _error, id) => [{ type: "AppointmentNote", id }],
    }),
  }),
});

export const {
  useGetAppointmentsQuery,
  useGetAppointmentsByDateQuery,
  useCreateAppointmentMutation,
  useUpdateAppointmentMutation,
  useDeleteAppointmentMutation,
  useGetAvailableSlotsQuery,
  useCreateAppointmentNoteMutation,
  useGetAppointmentNoteQuery,
  useLazyGetAppointmentNoteQuery,
} = appointmentApi;
