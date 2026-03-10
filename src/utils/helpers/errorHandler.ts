import { StatusCodes } from "http-status-codes";

import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { ERROR_MESSAGES } from "../../config/constants/errorMessages";

function isFetchBaseQueryError(err: unknown): err is FetchBaseQueryError {
  return typeof err === "object" && err !== null && "status" in err;
}

export function getErrorMessage(err: unknown): string {
  if (isFetchBaseQueryError(err)) {
    if (err.status === "FETCH_ERROR") return ERROR_MESSAGES.NETWORK;
    if (err.status === StatusCodes.UNPROCESSABLE_ENTITY) return ERROR_MESSAGES.VALIDATION;
    if (err.status === StatusCodes.UNAUTHORIZED) return ERROR_MESSAGES.UNAUTHORIZED;
    if (typeof err.status === "number" && err.status >= StatusCodes.INTERNAL_SERVER_ERROR)
      return ERROR_MESSAGES.SERVER;
  }

  return ERROR_MESSAGES.DEFAULT;
}