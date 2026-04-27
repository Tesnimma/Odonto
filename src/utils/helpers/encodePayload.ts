export function encodeString(
  value: string | undefined | null,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  return encodeURIComponent(value.trim());
}

export function encodeAppointmentPayload<T extends { notes?: string | null }>(
  payload: T,
): T {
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
