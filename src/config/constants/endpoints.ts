export const ENDPOINTS = {
  AUTH: {
    REFRESH: "/auth/refresh",
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REGISTER: "/auth/register",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
    CHANGE_PASSWORD: "/auth/change-password",
    UPDATE_PROFILE: "/auth/profile",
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
  APPOINTMENTS: {
    LIST: "/appointments",
    CREATE: "/appointments",
    GET: (id: number) => `/appointments/${id}`,
    AVAILABLE_SLOTS: "/appointments/available-slots",
    UPDATE: (id: number) => `/appointments/${id}`,
    DELETE: (id: number) => `/appointments/${id}`,
  },
  RADIOGRAPHS: {
    LIST: "/radiographs",
    CREATE: "/radiographs",
    GET: (id: number) => `/radiographs/${id}`,
    DELETE: (id: number) => `/radiographs/${id}`,
  },
  DIAGNOSIS_ANNOTATIONS: (id: number) => `/diagnoses/${id}/annotations`,
  REPORTS: {
    LIST: "/reports",
    GENERATE: "/reports/generate",
    UPDATE: (id: number) => `/reports/${id}`,
  },
  ASSISTANTS: {
    CREATE: "/auth/assistants",
    LIST: "/auth/assistants",
    DELETE: (id: string) => `/auth/assistants/${id}`,
    UPDATE: (id: string) => `/auth/assistants/${id}`,
  },
  NOTIFICATIONS: {
    LIST: "/notifications",
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    MARK_ALL_READ: "/notifications/read-all",
    DELETE: (id: string) => `/notifications/${id}`,
  },
  NOTIFICATION_PREFERENCES: {
    GET: "/notification-preferences",
    UPDATE: "/notification-preferences",
  },
  DASHBOARD: "/dashboard",
} as const;
