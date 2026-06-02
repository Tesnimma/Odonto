export const STORAGE_KEYS = {
  TOKEN: 'token',
  REFRESH_TOKEN: 'refresh_token',
  I18N_LANGUAGE: 'i18nextLng',
  AVAILABILITY_SCHEDULE: (userId: number | string) =>
    `availability_schedule:${userId}`,
  APPOINTMENT_VIEW: (userId: number | string) => `appointment_view:${userId}`,
  DIAGNOSIS_FEEDBACK_DRAFT: (diagnosisId: number) =>
    `diagnosis_feedback_draft_${diagnosisId}`,
} as const;
