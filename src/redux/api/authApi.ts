import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  AuthResponse,
  ChangePasswordData,
  LoginData,
  RegisterData,
  RegisterRedirectResponse,
  UpdateProfileData,
  User,
} from "../../types/auth.types";
import type {
  Assistant,
  AssistantData,
  AssistantResponse,
} from "../../types/assistant.types";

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
    register: builder.mutation<RegisterRedirectResponse, RegisterData>({
      query: (data) => ({
        url: ENDPOINTS.AUTH.REGISTER,
        method: "POST",
        body: data,
      }),
      transformResponse: (response: { data: RegisterRedirectResponse }) =>
        response.data,
    }),
    forgotPassword: builder.mutation<void, { email: string }>({
      query: (data) => ({
        url: ENDPOINTS.AUTH.FORGOT_PASSWORD,
        method: "POST",
        body: data,
      }),
    }),
    resetPassword: builder.mutation<
      void,
      {
        token: string;
        email: string;
        password: string;
        password_confirmation: string;
      }
    >({
      query: (data) => ({
        url: ENDPOINTS.AUTH.RESET_PASSWORD,
        method: "POST",
        body: data,
      }),
    }),
    updateProfile: builder.mutation<
      { status: boolean; message: string },
      UpdateProfileData
    >({
      invalidatesTags: ["User"],
      query: (data) => ({
        url: ENDPOINTS.AUTH.UPDATE_PROFILE,
        method: "PUT",
        body: data,
      }),
    }),
    changePassword: builder.mutation<
      { status: boolean; message: string },
      ChangePasswordData
    >({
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
    createAssistant: builder.mutation<AssistantResponse, AssistantData>({
      query: (data) => ({
        url: ENDPOINTS.ASSISTANTS.CREATE,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Assistants"],
    }),
    listAssistants: builder.query<Assistant[], void>({
      query: () => ({
        url: ENDPOINTS.ASSISTANTS.LIST,
        method: "GET",
      }),
      transformResponse: (response: { data: Assistant[] } | Assistant[]) => {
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
      Assistant,
      { id: string } & Partial<AssistantData>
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
