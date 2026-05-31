import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { STORAGE_KEYS } from "../../config/constants/storageKeys";
import type {
  AvailabilitySettings,
  WeeklyAvailability,
} from "../../types/availability.types";
import {
  createDefaultAvailabilitySettings,
  normalizeAvailabilitySettings,
  normalizeDaysOff,
  normalizeSlotDurationMinutes,
  normalizeWeeklyAvailability,
} from "../../utils/helpers/availability";

interface AvailabilityState {
  // Settings are scoped per account: persistence reads/writes the user-specific
  // localStorage key so two accounts on the same browser never share settings.
  userId: number | null;
  weeklySchedule: WeeklyAvailability;
  slotDurationMinutes: number;
  daysOff: string[];
}

function loadPersistedSettings(userId: number): AvailabilitySettings {
  if (typeof window === "undefined") {
    return createDefaultAvailabilitySettings();
  }

  try {
    const rawSettings = window.localStorage.getItem(
      STORAGE_KEYS.AVAILABILITY_SCHEDULE(userId),
    );

    // A new account has nothing stored yet, so it starts from defaults
    // (empty days off).
    if (!rawSettings) {
      return createDefaultAvailabilitySettings();
    }

    const parsed = JSON.parse(rawSettings);

    if (parsed.weeklySchedule || parsed.slotDurationMinutes || parsed.daysOff) {
      return normalizeAvailabilitySettings(parsed);
    }

    return {
      weeklySchedule: normalizeWeeklyAvailability(parsed),
      slotDurationMinutes:
        createDefaultAvailabilitySettings().slotDurationMinutes,
      daysOff: normalizeDaysOff(),
    };
  } catch {
    return createDefaultAvailabilitySettings();
  }
}

function persistSettings(
  userId: number | null,
  settings: AvailabilitySettings,
) {
  if (typeof window === "undefined" || userId === null) {
    return;
  }

  window.localStorage.setItem(
    STORAGE_KEYS.AVAILABILITY_SCHEDULE(userId),
    JSON.stringify(settings),
  );
}

function getCurrentSettings(
  state: AvailabilityState,
): AvailabilitySettings {
  return {
    weeklySchedule: state.weeklySchedule,
    slotDurationMinutes: state.slotDurationMinutes,
    daysOff: state.daysOff,
  };
}

const defaults = createDefaultAvailabilitySettings();

const initialState: AvailabilityState = {
  userId: null,
  weeklySchedule: defaults.weeklySchedule,
  slotDurationMinutes: defaults.slotDurationMinutes,
  daysOff: defaults.daysOff,
};

const availabilitySlice = createSlice({
  name: "availability",
  initialState,
  reducers: {
    // Switch the active account: load that user's persisted settings into state
    // (or defaults if they have none yet). Pass null on logout to fall back to
    // defaults in memory without touching any stored settings.
    setAvailabilityUser: (state, action: PayloadAction<number | null>) => {
      state.userId = action.payload;

      const settings =
        action.payload === null
          ? createDefaultAvailabilitySettings()
          : loadPersistedSettings(action.payload);

      state.weeklySchedule = settings.weeklySchedule;
      state.slotDurationMinutes = settings.slotDurationMinutes;
      state.daysOff = settings.daysOff;
    },
    setWeeklySchedule: (state, action: PayloadAction<WeeklyAvailability>) => {
      state.weeklySchedule = normalizeWeeklyAvailability(action.payload);
      persistSettings(state.userId, getCurrentSettings(state));
    },
    setSlotDurationMinutes: (state, action: PayloadAction<number>) => {
      state.slotDurationMinutes = normalizeSlotDurationMinutes(action.payload);
      persistSettings(state.userId, getCurrentSettings(state));
    },
    addDayOff: (state, action: PayloadAction<string>) => {
      state.daysOff = normalizeDaysOff([...state.daysOff, action.payload]);
      persistSettings(state.userId, getCurrentSettings(state));
    },
    removeDayOff: (state, action: PayloadAction<string>) => {
      state.daysOff = state.daysOff.filter((date) => date !== action.payload);
      persistSettings(state.userId, getCurrentSettings(state));
    },
    setDaysOff: (state, action: PayloadAction<string[]>) => {
      state.daysOff = normalizeDaysOff(action.payload);
      persistSettings(state.userId, getCurrentSettings(state));
    },
    resetWeeklySchedule: (state) => {
      const defaultSettings = createDefaultAvailabilitySettings();
      state.weeklySchedule = defaultSettings.weeklySchedule;
      state.slotDurationMinutes = defaultSettings.slotDurationMinutes;
      state.daysOff = defaultSettings.daysOff;
      persistSettings(state.userId, getCurrentSettings(state));
    },
  },
});

export const {
  setAvailabilityUser,
  setWeeklySchedule,
  setSlotDurationMinutes,
  addDayOff,
  removeDayOff,
  setDaysOff,
  resetWeeklySchedule,
} = availabilitySlice.actions;

export default availabilitySlice.reducer;
