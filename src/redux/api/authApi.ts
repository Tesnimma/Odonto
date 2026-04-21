import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  AssistantCreateResponse,
  AssistantRecord,
  AssistantRegistrationData,
  AuthResponse,
  ChangePasswordData,
  LoginData,
  RegisterData,
  UpdateProfileData,
  User,
} from "../../types/auth.types";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Assistants"],
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginData>({
      query: (credentials) => ({
        url: ENDPOINTS.AUTH.LOGIN,
        method: "POST",
        body: credentials,
      }),
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: ENDPOINTS.AUTH.LOGOUT,
        method: "POST",
      }),
    }),
    register: builder.mutation<AuthResponse, RegisterData>({
      query: (data) => ({
        url: ENDPOINTS.AUTH.REGISTER,
        method: "POST",
        body: data,
      }),
    }),
    forgotPassword: builder.mutation<void, { email: string }>({
      query: (data) => ({
        url: ENDPOINTS.AUTH.FORGOT_PASSWORD,
        method: "POST",
        body: data,
      }),
    }),
    resetPassword: builder.mutation<void, unknown>({
      query: (data) => ({
        url: ENDPOINTS.AUTH.RESET_PASSWORD,
        method: "POST",
        body: data,
      }),
    }),
    updateProfile: builder.mutation<unknown, UpdateProfileData>({
      invalidatesTags: ["User"],
      query: (data) => ({
        url: ENDPOINTS.AUTH.UPDATE_PROFILE,
        method: "PUT",
        body: data,
      }),
    }),
    changePassword: builder.mutation<unknown, ChangePasswordData>({
      query: (data) => ({
        url: ENDPOINTS.AUTH.CHANGE_PASSWORD,
        method: "POST",
        body: {
          current_password: data.currentPassword,
          password: data.newPassword,
          password_confirmation: data.confirmNewPassword,
        },
      }),
    }),
    getUser: builder.query<User, void>({
      query: () => ({ url: ENDPOINTS.USER.GET, method: "GET" }),
      providesTags: ["User"],
    }),
    createAssistant: builder.mutation<
      AssistantCreateResponse,
      AssistantRegistrationData
    >({
      query: (data) => ({
        url: ENDPOINTS.ASSISTANTS.CREATE,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Assistants"],
    }),
    listAssistants: builder.query<AssistantRecord[], void>({
      query: () => ({
        url: ENDPOINTS.ASSISTANTS.LIST,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        return Array.isArray(response) ? response : response.data || [];
      },
      providesTags: ["Assistants"],
    }),
    deleteAssistant: builder.mutation<
      { status: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: ENDPOINTS.ASSISTANTS.DELETE(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Assistants"],
    }),
    updateAssistant: builder.mutation<
      AssistantRecord,
      { id: string } & Partial<AssistantRegistrationData>
    >({
      query: ({ id, ...data }) => ({
        url: ENDPOINTS.ASSISTANTS.UPDATE(id),
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Assistants"],
    }),
  }),
});

export const {
  useChangePasswordMutation,
  useCreateAssistantMutation,
  useDeleteAssistantMutation,
  useUpdateAssistantMutation,
  useListAssistantsQuery,
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useUpdateProfileMutation,
  useGetUserQuery,
} = authApi;
