export const ENDPOINTS = {
  AUTH: {
    REFRESH: "/auth/refresh",
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REGISTER: "/auth/register",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
  },
  USER: {
    GET: "/user",
  },
} as const;
