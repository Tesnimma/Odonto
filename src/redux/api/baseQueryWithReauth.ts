import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { StatusCodes } from "http-status-codes";
import { STORAGE_KEYS } from "../../config/constants/storageKeys";
import { ENDPOINTS } from "../../config/constants/endpoints";
import { ROUTES } from "../../config/constants/routes";
import { baseQuery } from "./baseQuery";

// Billing-related endpoints must never trigger the 402 redirect, otherwise the
// Subscribe / billing-status pages would loop while resolving the lapsed state.
const BILLING_ENDPOINTS: string[] = [
  ENDPOINTS.BILLING.PLANS,
  ENDPOINTS.BILLING.STATUS,
  ENDPOINTS.BILLING.CHECKOUT,
  ENDPOINTS.BILLING.VERIFY,
  ENDPOINTS.AUTH.REGISTER,
  ENDPOINTS.AUTH.REGISTER_VERIFY,
];

// Public / auth endpoints: they don't require a session, so a 401 from them must
// never kick off a token refresh or a redirect (e.g. plans on the register page).
const PUBLIC_ENDPOINTS: string[] = [
  ENDPOINTS.AUTH.LOGIN,
  ENDPOINTS.AUTH.REFRESH,
  ENDPOINTS.AUTH.REGISTER,
  ENDPOINTS.AUTH.REGISTER_VERIFY,
  ENDPOINTS.AUTH.FORGOT_PASSWORD,
  ENDPOINTS.AUTH.RESET_PASSWORD,
  ENDPOINTS.BILLING.PLANS,
];

// Pages reachable while logged out — never force a redirect away from them, or a
// stray 401/402 would loop the user back onto the page they're already on.
const PUBLIC_PATHS: string[] = [
  ROUTES.LOGIN,
  ROUTES.REGISTER,
  ROUTES.FORGOT_PASSWORD,
  ROUTES.RESET_PASSWORD,
];

const isOnPublicPage = (): boolean =>
  PUBLIC_PATHS.some((path) => window.location.pathname.startsWith(path));

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === StatusCodes.PAYMENT_REQUIRED) {
    const url = typeof args === "string" ? args : args.url;
    if (!BILLING_ENDPOINTS.includes(url) && !isOnPublicPage()) {
      const role = localStorage.getItem(STORAGE_KEYS.USER_ROLE);
      window.location.href =
        role === "assistant" ? ROUTES.BILLING_LOCKED : ROUTES.SUBSCRIBE;
    }
    return result;
  }

  if (result.error?.status === 401) {
    const url = typeof args === "string" ? args : args.url;

    // Public / auth endpoints never need reauth (and a 401 there is expected
    // when logged out — e.g. plans on the register page).
    if (PUBLIC_ENDPOINTS.includes(url)) {
      return result;
    }

    const refreshResult = await baseQuery(
      { url: ENDPOINTS.AUTH.REFRESH, method: "POST" },
      api,
      extraOptions,
    );
    if (refreshResult.data) {
      const data = refreshResult.data as { access_token: string };
      localStorage.setItem(STORAGE_KEYS.TOKEN, data.access_token);
      result = await baseQuery(args, api, extraOptions);
    } else {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      // Defense-in-depth: don't bounce when already on a logged-out page,
      // otherwise the login/register page would loop.
      if (!isOnPublicPage()) {
        window.location.href = ROUTES.LOGIN;
      }
    }
  }

  return result;
};
