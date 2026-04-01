import type { BadgeVariant } from "../../components/Badge/Badge.styles";

export const APPOINTMENT_STATUSES = ["pending", "confirmed", "completed", "cancelled"] as const;
export type AppointmentStatus = typeof APPOINTMENT_STATUSES[number];

export const APPOINTMENT_STATUS_VARIANT: Record<AppointmentStatus, BadgeVariant> = {
  confirmed: "success",
  pending: "warning",
  cancelled: "error",
  completed: "primary",
};
