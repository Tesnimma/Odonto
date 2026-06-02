import type { AppointmentPayload } from "../../types/appointment.types";

export function encodeString(
  value: string | undefined | null,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  return value.trim();
}

export function encodeAppointmentPayload(
  payload: AppointmentPayload,
): AppointmentPayload {
  return {
    ...payload,
    notes: encodeString(payload.notes),
  };
}

export function encodeRadiographPayload<T extends { notes?: string | null }>(
  payload: T,
): T {
  return {
    ...payload,
    notes: encodeString(payload.notes),
  };
}
