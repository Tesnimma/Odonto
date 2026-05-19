import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { dashboardApi } from "./dashboardApi";
import { mapDiagnosis, type MappedDiagnosis } from "./mappers/diagnosis.mapper";
import type { RawDiagnosis } from "../../types/diagnosis.types";
import type { DiagnosisFeedbackPayload } from "../../types/feedback.types";
import { ENDPOINTS } from "../../config/constants/endpoints";

export const diagnosisApi = createApi({
  reducerPath: "diagnosisApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Diagnosis", "Dashboard"],
  endpoints: (builder) => ({
    getDiagnosis: builder.query<MappedDiagnosis, number>({
      query: (diagnosisId) => ({
        url: `/diagnoses/${diagnosisId}`,
        method: "GET",
      }),
      transformResponse: (response: { data: RawDiagnosis }) =>
        mapDiagnosis(response.data),
      providesTags: (_result, _error, id) => [{ type: "Diagnosis", id }],
    }),
    submitDiagnosisFeedback: builder.mutation<void, DiagnosisFeedbackPayload>({
      query: ({ diagnosisId, annotations }) => ({
        url: ENDPOINTS.DIAGNOSIS_ANNOTATIONS(diagnosisId),
        method: "POST",
        body: {
          annotations: annotations.map((a) => ({
            type: a.type,
            finding_index: a.findingId ?? null, 
            bbox: a.bbox,
            class_name: a.className, 
            tooth_number: a.toothNumber ?? null, 
          })),
        },
      }),
      invalidatesTags: (_result, _err, { diagnosisId }) => [
        { type: "Diagnosis", id: diagnosisId },
        "Dashboard",
      ],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(dashboardApi.util.invalidateTags(["Dashboard"]));
        } catch {
        }
      },
    }),
  }),
});

export const { useGetDiagnosisQuery, useSubmitDiagnosisFeedbackMutation } =
  diagnosisApi;
