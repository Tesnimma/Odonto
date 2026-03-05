export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
} as const;

export const DASHBOARD_ROUTES = {
  HOME:         'overview',
  PATIENTS:     'patients',
  APPOINTMENTS: 'appointments',
  RADIOGRAPHS:  'radiographs',
  DIAGNOSES:    'diagnoses',
  REPORTS:      'reports',
  ANALYTICS:    'analytics',
  SETTINGS:     'settings',
} as const;