export type NotificationType =
  | "diagnosis_ready"
  | "low_confidence"
  | "appointment_reminder";

export interface NotificationData {
  type: string;
  title: string;
  body: string;
  body_params?: Record<string, string>;
  action_url: string;
  diagnosis_id?: number;
  appointment_id?: number;
}

export interface Notification {
  id: string;
  type: string;
  data: NotificationData;
  read_at: string | null;
  created_at: string;
}

export interface NotificationPaginatedResponse {
  data: Notification[];
  current_page: number;
  last_page: number;
  total: number;
}