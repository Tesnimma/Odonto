import { createApi } from "@reduxjs/toolkit/query/react";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  Patient,
  PatientFilters,
  PaginatedPatients,
} from "../../types/patient.types";
import type { PatientFormData } from "../../features/patients/schemas/patient.schema";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { dashboardApi } from "./dashboardApi";

export const patientApi = createApi({
  reducerPath: "patientApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Patient", "Dashboard"],
  endpoints: (builder) => ({
    getPatients: builder.query<PaginatedPatients, PatientFilters>({
      query: (filters) => ({
        url: ENDPOINTS.PATIENTS.LIST,
        method: "GET",
        params: filters,
      }),
      transformResponse: (response: { data: PaginatedPatients }) =>
        response.data,
      providesTags: ["Patient"],
    }),

    getPatient: builder.query<Patient, number>({
      query: (id) => ({ url: ENDPOINTS.PATIENTS.GET(id), method: "GET" }),
      transformResponse: (response: { data: Patient }) => response.data,
      providesTags: (_result, _error, id) => [{ type: "Patient", id }],
    }),

    createPatient: builder.mutation<Patient, PatientFormData>({
      query: (payload) => ({
        url: ENDPOINTS.PATIENTS.CREATE,
        method: "POST",
        body: payload,
      }),
      transformResponse: (response: { data: Patient }) => response.data,
      invalidatesTags: ["Patient", "Dashboard"],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(dashboardApi.util.invalidateTags(["Dashboard"]));
        } catch {
          /* swallow */
        }
      },
    }),

    updatePatient: builder.mutation<
      Patient,
      { id: number; payload: PatientFormData }
    >({
      query: ({ id, payload }) => ({
        url: ENDPOINTS.PATIENTS.UPDATE(id),
        method: "PUT",
        body: payload,
      }),
      transformResponse: (response: { data: Patient }) => response.data,
      invalidatesTags: ["Patient"],
    }),

    deletePatient: builder.mutation<void, number>({
      query: (id) => ({
        url: ENDPOINTS.PATIENTS.DELETE(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Patient", "Dashboard"],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(dashboardApi.util.invalidateTags(["Dashboard"]));
        } catch {
          /* swallow */
        }
      },
    }),
  }),
});

export const {
  useGetPatientsQuery,
  useGetPatientQuery,
  useCreatePatientMutation,
  useUpdatePatientMutation,
  useDeletePatientMutation,
} = patientApi;
