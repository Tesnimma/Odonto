import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { mapDiagnosis, type MappedDiagnosis } from "./mappers/diagnosis.mapper";
import type { RawDiagnosis } from "../../types/diagnosis.types";

export const diagnosisApi = createApi({
  reducerPath: "diagnosisApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Diagnosis"],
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
  }),
});

export const { useGetDiagnosisQuery } = diagnosisApi;