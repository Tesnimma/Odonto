import { createApi } from "@reduxjs/toolkit/query/react";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  AppointmentThisWeek,
  DashboardResponse,
  DiagnosisByType,
  LatestPendingDiagnosis,
  PatientsByAge,
  TodayAppointment,
} from "../../types/dashboard.types";
import { baseQueryWithReauth } from "./baseQueryWithReauth";

interface RawDashboardResponse {
  total_patients: number;
  patients_growth_percentage: number;
  appointments_this_month: number;
  appointments_growth_percentage: number;
  avg_diagnosis_accuracy: number;
  pending_validations: number;
  diagnoses_by_type: DiagnosisByType[];
  patients_by_age: PatientsByAge[];
  appointments_this_week: Record<string, number> | AppointmentThisWeek[];
  todays_appointments: TodayAppointment[];
  latest_pending_diagnoses: LatestPendingDiagnosis[];
}

const WEEK_ORDER = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

function toWeeklyCounts(
  value: Record<string, number> | AppointmentThisWeek[],
): AppointmentThisWeek[] {
  if (Array.isArray(value)) return value;
  const safe = value ?? {};
  const ordered = WEEK_ORDER.filter((day) => day in safe).map((day) => ({
    day,
    count: Number(safe[day]) || 0,
  }));
  if (ordered.length > 0) return ordered;
  return Object.entries(safe).map(([day, count]) => ({
    day,
    count: Number(count) || 0,
  }));
}

function normalize(raw: RawDashboardResponse): DashboardResponse {
  return {
    total_patients: raw.total_patients ?? 0,
    patients_growth_percentage: raw.patients_growth_percentage ?? 0,
    appointments_this_month: raw.appointments_this_month ?? 0,
    appointments_growth_percentage: raw.appointments_growth_percentage ?? 0,
    avg_diagnosis_accuracy: raw.avg_diagnosis_accuracy ?? 0,
    pending_validations: raw.pending_validations ?? 0,
    diagnoses_by_type: raw.diagnoses_by_type ?? [],
    patients_by_age: raw.patients_by_age ?? [],
    appointments_this_week: toWeeklyCounts(raw.appointments_this_week),
    today_appointments: raw.todays_appointments ?? [],
    latest_pending_diagnoses: raw.latest_pending_diagnoses ?? [],
  };
}

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Dashboard"],
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardResponse, void>({
      query: () => ({ url: ENDPOINTS.DASHBOARD, method: "GET" }),
      transformResponse: (response: { data: RawDashboardResponse }) =>
        normalize(response.data),
      providesTags: ["Dashboard"],
    }),
  }),
});

export const { useGetDashboardQuery } = dashboardApi;
