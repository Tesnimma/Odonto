export type WeekdayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface DayAvailability {
  day: WeekdayKey;
  enabled: boolean;
  startTime: string;
  endTime: string;
}

export interface AvailabilitySlot {
  time: string;
  available: boolean;
}

export type WeeklyAvailability = Record<WeekdayKey, DayAvailability>;

export interface AvailabilitySettings {
  weeklySchedule: WeeklyAvailability;
  slotDurationMinutes: number;
  daysOff: string[];
}
