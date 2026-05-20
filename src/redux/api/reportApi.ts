import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  GenerateReportPayload,
  RawReport,
  ReportData,
  UpdateReportPayload,
} from "../../types/report.types";

const unwrapReport = (response: { data: ReportData } | ReportData) =>
  "data" in response && (response as { data: ReportData }).data
    ? (response as { data: ReportData }).data
    : (response as ReportData);

export const reportApi = createApi({
  reducerPath: "reportApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Report"],
  endpoints: (builder) => ({
    generateReport: builder.mutation<ReportData, GenerateReportPayload>({
      query: (payload) => ({
        url: ENDPOINTS.REPORTS.GENERATE,
        method: "POST",
        body: payload,
      }),
      transformResponse: unwrapReport,
    }),
    updateReport: builder.mutation<ReportData, UpdateReportPayload>({
      query: ({ report_id, report_text }) => ({
        url: ENDPOINTS.REPORTS.UPDATE(report_id),
        method: "PUT",
        body: { report_text },
      }),
      transformResponse: unwrapReport,
    }),
    getReportsByPatient: builder.query<RawReport[], number>({
      query: (patientId) => ({
        url: ENDPOINTS.REPORTS.LIST,
        method: "GET",
        params: { patient_id: patientId },
      }),
      transformResponse: (
        response: { data: RawReport[] } | RawReport[],
      ): RawReport[] =>
        Array.isArray(response) ? response : (response.data ?? []),
    }),
  }),
});

export const {
  useGenerateReportMutation,
  useUpdateReportMutation,
  useLazyGetReportsByPatientQuery,
} = reportApi;
