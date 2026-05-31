export const STORAGE_KEYS = {
  TOKEN: 'token',
  REFRESH_TOKEN: 'refresh_token',
  USER_ROLE: 'user_role',
  I18N_LANGUAGE: 'i18nextLng',
  AVAILABILITY_SCHEDULE: (userId: number | string) =>
    `availability_schedule:${userId}`,
  DIAGNOSIS_FEEDBACK_DRAFT: (diagnosisId: number) =>
    `diagnosis_feedback_draft_${diagnosisId}`,
} as const;
