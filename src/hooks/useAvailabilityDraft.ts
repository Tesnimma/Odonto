import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  resetWeeklySchedule,
  setSlotDurationMinutes,
  setDaysOff,
  setWeeklySchedule,
} from "../redux/slices/availabilitySlice";
import type { WeekdayKey, WeeklyAvailability } from "../types/availability.types";
import {
  createDefaultAvailabilitySettings,
  normalizeDaysOff,
} from "../utils/helpers/availability";

export interface UseAvailabilityDraftResult {
  draftSchedule: WeeklyAvailability;
  draftSlotDurationMinutes: number;
  draftDaysOff: string[];
  setDraftSlotDurationMinutes: Dispatch<SetStateAction<number>>;
  hasChanges: boolean;
  updateDay: (
    dayKey: WeekdayKey,
    key: "enabled" | "startTime" | "endTime",
    value: boolean | string,
  ) => void;
  toggleDayOff: (date: string) => void;
  selectDaysOffRange: (dates: string[]) => void;
  handleSave: () => void;
  handleReset: () => void;
}

function useAvailabilityDraft(): UseAvailabilityDraftResult {
  const dispatch = useAppDispatch();

  const savedSchedule = useAppSelector(
    (state) => state.availability.weeklySchedule,
  );
  const savedSlotDurationMinutes = useAppSelector(
    (state) => state.availability.slotDurationMinutes,
  );
  const savedDaysOff = useAppSelector((state) => state.availability.daysOff);

  const [draftSchedule, setDraftSchedule] =
    useState<WeeklyAvailability>(savedSchedule);
  const [draftSlotDurationMinutes, setDraftSlotDurationMinutes] = useState(
    savedSlotDurationMinutes,
  );
  const [draftDaysOff, setDraftDaysOff] = useState(savedDaysOff);

  useEffect(() => {
    setDraftSchedule(savedSchedule);
    setDraftSlotDurationMinutes(savedSlotDurationMinutes);
    setDraftDaysOff(savedDaysOff);
  }, [savedDaysOff, savedSchedule, savedSlotDurationMinutes]);

  const hasChanges = useMemo(
    () =>
      JSON.stringify(draftSchedule) !== JSON.stringify(savedSchedule) ||
      draftSlotDurationMinutes !== savedSlotDurationMinutes ||
      JSON.stringify(draftDaysOff) !== JSON.stringify(savedDaysOff),
    [
      draftSchedule,
      savedSchedule,
      draftSlotDurationMinutes,
      savedSlotDurationMinutes,
      draftDaysOff,
      savedDaysOff,
    ],
  );

  const updateDay = (
    dayKey: WeekdayKey,
    key: "enabled" | "startTime" | "endTime",
    value: boolean | string,
  ) => {
    setDraftSchedule((current) => {
      const currentDay = current[dayKey];

      if (key === "enabled") {
        return {
          ...current,
          [dayKey]: {
            ...currentDay,
            enabled: value as boolean,
          },
        };
      }

      return {
        ...current,
        [dayKey]: {
          ...currentDay,
          [key]: value as string,
        },
      };
    });
  };

  const toggleDayOff = (date: string) => {
    setDraftDaysOff((current) =>
      current.includes(date)
        ? current.filter((dayOff) => dayOff !== date)
        : normalizeDaysOff([...current, date]),
    );
  };

  const selectDaysOffRange = (dates: string[]) => {
    setDraftDaysOff((current) => normalizeDaysOff([...current, ...dates]));
  };

  const handleSave = () => {
    dispatch(setWeeklySchedule(draftSchedule));
    dispatch(setSlotDurationMinutes(draftSlotDurationMinutes));
    dispatch(setDaysOff(draftDaysOff));
  };

  const handleReset = () => {
    const defaults = createDefaultAvailabilitySettings();

    setDraftSchedule(defaults.weeklySchedule);
    setDraftSlotDurationMinutes(defaults.slotDurationMinutes);
    setDraftDaysOff(defaults.daysOff);
    dispatch(resetWeeklySchedule());
  };

  return {
    draftSchedule,
    draftSlotDurationMinutes,
    draftDaysOff,
    setDraftSlotDurationMinutes,
    hasChanges,
    updateDay,
    toggleDayOff,
    selectDaysOffRange,
    handleSave,
    handleReset,
  };
}

export default useAvailabilityDraft;
