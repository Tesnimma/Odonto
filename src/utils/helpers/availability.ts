import type {
  AvailabilitySettings,
  AvailabilitySlot,
  DayAvailability,
  WeekdayKey,
  WeeklyAvailability,
} from "../../types/availability.types";
import { parseISO } from "date-fns";

const DEFAULT_DAY_CONFIG: Array<{
  day: WeekdayKey;
  enabled: boolean;
  startTime: string;
  endTime: string;
}> = [
  { day: "monday", enabled: true, startTime: "08:00", endTime: "18:00" },
  { day: "tuesday", enabled: true, startTime: "08:00", endTime: "18:00" },
  { day: "wednesday", enabled: true, startTime: "08:00", endTime: "18:00" },
  { day: "thursday", enabled: true, startTime: "08:00", endTime: "18:00" },
  { day: "friday", enabled: true, startTime: "08:00", endTime: "18:00" },
  { day: "saturday", enabled: true, startTime: "08:00", endTime: "13:00" },
  { day: "sunday", enabled: false, startTime: "08:00", endTime: "13:00" },
];

const WEEKDAY_BY_DATE_INDEX: WeekdayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export const DEFAULT_SLOT_DURATION_MINUTES = 30;
export const SLOT_DURATION_OPTIONS = [15, 20, 30, 45, 60] as const;
export const DAY_ORDER: WeekdayKey[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const DAYS_OFF_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function toTimeLabel(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, "0");
  const minutes = (totalMinutes % 60).toString().padStart(2, "0");

  return `${hours}:${minutes}`;
}

export function createDefaultWeeklyAvailability(): WeeklyAvailability {
  return DEFAULT_DAY_CONFIG.reduce((schedule, dayConfig) => {
    schedule[dayConfig.day] = { ...dayConfig };
    return schedule;
  }, {} as WeeklyAvailability);
}

export function normalizeSlotDurationMinutes(value?: number | null) {
  if (!value || value <= 0) {
    return DEFAULT_SLOT_DURATION_MINUTES;
  }

  return value;
}

export function normalizeDaysOff(value?: string[] | null) {
  return Array.from(new Set(value ?? []))
    .filter((date) => DAYS_OFF_DATE_PATTERN.test(date))
    .sort();
}

export function createDefaultAvailabilitySettings(): AvailabilitySettings {
  return {
    weeklySchedule: createDefaultWeeklyAvailability(),
    slotDurationMinutes: DEFAULT_SLOT_DURATION_MINUTES,
    daysOff: [],
  };
}

export function normalizeWeeklyAvailability(
  value?: Partial<WeeklyAvailability> | null,
): WeeklyAvailability {
  const defaults = createDefaultWeeklyAvailability();

  if (!value) {
    return defaults;
  }

  return (Object.keys(defaults) as WeekdayKey[]).reduce((schedule, key) => {
    schedule[key] = {
      ...defaults[key],
      ...value[key],
      day: key,
    };
    return schedule;
  }, {} as WeeklyAvailability);
}

export function normalizeAvailabilitySettings(
  value?: Partial<AvailabilitySettings> | null,
): AvailabilitySettings {
  return {
    weeklySchedule: normalizeWeeklyAvailability(value?.weeklySchedule),
    slotDurationMinutes: normalizeSlotDurationMinutes(
      value?.slotDurationMinutes,
    ),
    daysOff: normalizeDaysOff(value?.daysOff),
  };
}

export function getWeekdayKeyFromDate(date: string): WeekdayKey {
  return WEEKDAY_BY_DATE_INDEX[parseISO(date).getDay()];
}

export function getAvailabilityForDate(
  schedule: WeeklyAvailability,
  date: string,
): DayAvailability {
  return schedule[getWeekdayKeyFromDate(date)];
}

export function hasValidAvailabilityWindow(day: DayAvailability) {
  return toMinutes(day.endTime) > toMinutes(day.startTime);
}

export function generateSlotsForDay(
  day: DayAvailability,
  slotDurationMinutes = DEFAULT_SLOT_DURATION_MINUTES,
): string[] {
  if (!day.enabled || !hasValidAvailabilityWindow(day)) {
    return [];
  }

  const slots: string[] = [];
  const start = toMinutes(day.startTime);
  const end = toMinutes(day.endTime);

  for (
    let current = start;
    current + slotDurationMinutes <= end;
    current += slotDurationMinutes
  ) {
    slots.push(toTimeLabel(current));
  }

  return slots;
}

export function generateAvailabilitySlots({
  schedule,
  slotDurationMinutes = DEFAULT_SLOT_DURATION_MINUTES,
  date,
  occupiedTimes = [],
}: {
  schedule: WeeklyAvailability;
  slotDurationMinutes?: number;
  date: string;
  occupiedTimes?: string[];
}): AvailabilitySlot[] {
  const dayAvailability = getAvailabilityForDate(schedule, date);
  const occupied = new Set(occupiedTimes);

  return generateSlotsForDay(dayAvailability, slotDurationMinutes).map(
    (time) => ({
      time,
      available: !occupied.has(time),
    }),
  );
}
