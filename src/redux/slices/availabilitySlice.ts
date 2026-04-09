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
  weeklySchedule: WeeklyAvailability;
  slotDurationMinutes: number;
  daysOff: string[];
}

function loadPersistedSettings(): AvailabilitySettings {
  if (typeof window === "undefined") {
    return createDefaultAvailabilitySettings();
  }

  try {
    const rawSettings = window.localStorage.getItem(
      STORAGE_KEYS.AVAILABILITY_SCHEDULE,
    );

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

function persistSettings(settings: AvailabilitySettings) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    STORAGE_KEYS.AVAILABILITY_SCHEDULE,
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

const persistedSettings = loadPersistedSettings();

const initialState: AvailabilityState = {
  weeklySchedule: persistedSettings.weeklySchedule,
  slotDurationMinutes: persistedSettings.slotDurationMinutes,
  daysOff: persistedSettings.daysOff,
};

const availabilitySlice = createSlice({
  name: "availability",
  initialState,
  reducers: {
    setWeeklySchedule: (state, action: PayloadAction<WeeklyAvailability>) => {
      state.weeklySchedule = normalizeWeeklyAvailability(action.payload);
      persistSettings(getCurrentSettings(state));
    },
    setSlotDurationMinutes: (state, action: PayloadAction<number>) => {
      state.slotDurationMinutes = normalizeSlotDurationMinutes(action.payload);
      persistSettings(getCurrentSettings(state));
    },
    addDayOff: (state, action: PayloadAction<string>) => {
      state.daysOff = normalizeDaysOff([...state.daysOff, action.payload]);
      persistSettings(getCurrentSettings(state));
    },
    removeDayOff: (state, action: PayloadAction<string>) => {
      state.daysOff = state.daysOff.filter((date) => date !== action.payload);
      persistSettings(getCurrentSettings(state));
    },
    setDaysOff: (state, action: PayloadAction<string[]>) => {
      state.daysOff = normalizeDaysOff(action.payload);
      persistSettings(getCurrentSettings(state));
    },
    resetWeeklySchedule: (state) => {
      const defaults = createDefaultAvailabilitySettings();
      state.weeklySchedule = defaults.weeklySchedule;
      state.slotDurationMinutes = defaults.slotDurationMinutes;
      state.daysOff = defaults.daysOff;
      persistSettings(getCurrentSettings(state));
    },
  },
});

export const {
  setWeeklySchedule,
  setSlotDurationMinutes,
  addDayOff,
  removeDayOff,
  setDaysOff,
  resetWeeklySchedule,
} = availabilitySlice.actions;

export default availabilitySlice.reducer;
