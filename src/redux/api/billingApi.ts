import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQueryWithReauth";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  CheckoutResponse,
  Plan,
  PlanKey,
  SubscriptionStatus,
  VerifyRegistrationResponse,
  VerifyRenewalResponse,
} from "../../types/billing.types";

export const billingApi = createApi({
  reducerPath: "billingApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Subscription"],
  endpoints: (builder) => ({
    // Public: plan prices come from config and need no auth. baseQuery only
    // attaches a Bearer token when one exists, so this works while logged out
    // (the register page relies on this).
    getPlans: builder.query<Plan[], void>({
      query: () => ({ url: ENDPOINTS.BILLING.PLANS, method: "GET" }),
      transformResponse: (response: { data: Plan[] }) => response.data,
    }),
    getStatus: builder.query<SubscriptionStatus, void>({
      query: () => ({ url: ENDPOINTS.BILLING.STATUS, method: "GET" }),
      transformResponse: (response: { data: SubscriptionStatus }) =>
        response.data,
      providesTags: ["Subscription"],
    }),
    checkout: builder.mutation<CheckoutResponse, { plan: PlanKey }>({
      query: (body) => ({
        url: ENDPOINTS.BILLING.CHECKOUT,
        method: "POST",
        body,
      }),
      transformResponse: (response: { data: CheckoutResponse }) =>
        response.data,
    }),
    verifyRenewal: builder.mutation<
      VerifyRenewalResponse,
      { paymentRef: string }
    >({
      query: ({ paymentRef }) => ({
        url: ENDPOINTS.BILLING.VERIFY,
        method: "POST",
        body: { payment_ref: paymentRef },
      }),
      transformResponse: (response: { data: VerifyRenewalResponse }) =>
        response.data,
      invalidatesTags: ["Subscription"],
    }),
    verifyRegistration: builder.mutation<
      VerifyRegistrationResponse,
      { paymentRef: string }
    >({
      query: ({ paymentRef }) => ({
        url: ENDPOINTS.AUTH.REGISTER_VERIFY,
        method: "POST",
        body: { payment_ref: paymentRef },
      }),
      transformResponse: (response: { data: VerifyRegistrationResponse }) =>
        response.data,
    }),
  }),
});

export const {
  useGetPlansQuery,
  useGetStatusQuery,
  useLazyGetStatusQuery,
  useCheckoutMutation,
  useVerifyRenewalMutation,
  useVerifyRegistrationMutation,
} = billingApi;
