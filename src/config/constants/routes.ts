export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  FORBIDDEN: '/403',
} as const;

export const DASHBOARD_ROUTES = {
  HOME:         'overview',
  PATIENTS:     'patients',
  APPOINTMENTS: 'appointments',
  SETTINGS:     'settings',
} as const;