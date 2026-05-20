import { createApi } from "@reduxjs/toolkit/query/react";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  Radiograph,
  RadiographFilters,
  RadiographPayload,
  PaginatedRadiographs,
} from "../../types/radiograph.types";
import {
  mapPaginatedRadiographs,
  mapRadiograph,
  mapRadiographFilters,
  type RawPaginatedRadiographs,
  type RawRadiograph,
} from "./mappers/radiograph.mapper";
import { baseQueryWithReauth } from "./baseQueryWithReauth";

export const radiographApi = createApi({
  reducerPath: "radiographApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Radiograph"],
  endpoints: (builder) => ({
    getRadiographs: builder.query<PaginatedRadiographs, RadiographFilters>({
      query: (filters) => ({
        url: ENDPOINTS.RADIOGRAPHS.LIST,
        method: "GET",
        params: mapRadiographFilters(filters),
      }),
      transformResponse: (response: { data: RawPaginatedRadiographs }) =>
        mapPaginatedRadiographs(response.data),
      providesTags: ["Radiograph"],
    }),

    uploadRadiograph: builder.mutation<Radiograph, RadiographPayload>({
      query: (payload) => {
        const formData = new FormData();
        formData.append("patient_id", String(payload.patientId));
        formData.append("image", payload.image);
        formData.append("imageType", payload.imageType);
        if (payload.notes) formData.append("notes", payload.notes);

        return {
          url: ENDPOINTS.RADIOGRAPHS.CREATE,
          method: "POST",
          body: formData,
        };
      },
      transformResponse: (response: { data: RawRadiograph }) =>
        mapRadiograph(response.data),
      invalidatesTags: ["Radiograph"],
    }),

    deleteRadiograph: builder.mutation<void, number>({
      query: (id) => ({
        url: ENDPOINTS.RADIOGRAPHS.DELETE(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Radiograph"],
    }),
  }),
});

export const {
  useGetRadiographsQuery,
  useLazyGetRadiographsQuery,
  useUploadRadiographMutation,
  useDeleteRadiographMutation,
} = radiographApi;
