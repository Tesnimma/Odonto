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
  PATIENTS: {
    LIST: "/patients/search",
    CREATE: "/patients",
    GET: (id: number) => `/patients/${id}`,
    UPDATE: (id: number) => `/patients/${id}`,
    DELETE: (id: number) => `/patients/${id}`,
  },
} as const;
