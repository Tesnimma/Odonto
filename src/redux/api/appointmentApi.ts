import { createApi } from "@reduxjs/toolkit/query/react";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  Appointment,
  AppointmentFilters,
  AppointmentPayload,
  PaginatedAppointments,
} from "../../types/appointment.types";
import { baseQueryWithReauth } from "./baseQueryWithReauth";

export const appointmentApi = createApi({
  reducerPath: "appointmentApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Appointment"],
  endpoints: (builder) => ({
    getAppointmentsByDate: builder.query<Appointment[], string>({
      query: (date) => ({
        url: ENDPOINTS.APPOINTMENTS.LIST,
        method: "GET",
        params: { date_from: date, date_to: date, per_page: 100 },
      }),
      transformResponse: (response: { data: PaginatedAppointments }) =>
        response.data.data,
      providesTags: ["Appointment"],
    }),
    getAppointments: builder.query<PaginatedAppointments, AppointmentFilters>({
      query: (filters) => ({
        url: ENDPOINTS.APPOINTMENTS.LIST,
        method: "GET",
        params: filters,
      }),
      transformResponse: (response: { data: PaginatedAppointments }) =>
        response.data,
      providesTags: ["Appointment"],
    }),

    createAppointment: builder.mutation<Appointment, AppointmentPayload>({
      query: (payload) => ({
        url: ENDPOINTS.APPOINTMENTS.CREATE,
        method: "POST",
        body: payload,
      }),
      transformResponse: (response: { data: Appointment }) => response.data,
      invalidatesTags: ["Appointment"],
    }),

    updateAppointment: builder.mutation<
      Appointment,
      { id: number; payload: AppointmentPayload }
    >({
      query: ({ id, payload }) => ({
        url: ENDPOINTS.APPOINTMENTS.UPDATE(id),
        method: "PUT",
        body: payload,
      }),
      transformResponse: (response: { data: Appointment }) => response.data,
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
      invalidatesTags: ["Appointment"],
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
} = appointmentApi;
