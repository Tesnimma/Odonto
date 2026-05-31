export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  REGISTER_SUCCESS: '/register/success',
  REGISTER_FAIL: '/register/fail',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  SUBSCRIBE: '/subscribe',
  BILLING_SUCCESS: '/billing/success',
  BILLING_FAIL: '/billing/fail',
  BILLING_LOCKED: '/billing/locked',
  FORBIDDEN: '/403',
} as const;

export const DASHBOARD_ROUTES = {
  HOME:         'overview',
  PATIENTS:     'patients',
  APPOINTMENTS: 'appointments',
  SETTINGS:     'settings',
} as const;