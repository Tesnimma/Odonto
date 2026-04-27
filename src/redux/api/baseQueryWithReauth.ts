import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { STORAGE_KEYS } from "../../config/constants/storageKeys";
import { ENDPOINTS } from "../../config/constants/endpoints";
import { ROUTES } from "../../config/constants/routes";
import { baseQuery } from "./baseQuery";

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    const url = typeof args === "string" ? args : args.url;
    const isAuthEndpoint =
      url === ENDPOINTS.AUTH.LOGIN || url === ENDPOINTS.AUTH.REFRESH;

    if (!isAuthEndpoint) {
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
        window.location.href = ROUTES.LOGIN;
      }
    }
  }

  return result;
};
