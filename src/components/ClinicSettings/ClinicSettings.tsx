import { CalendarClock, Save } from "lucide-react";
import { useTranslation } from "react-i18next";
import DaysOffCalendar from "../DaysOffCalendar/DaysOffCalendar";
import CustomButton from "../CustomButton/CustomButton";
import FormField from "../FormField/FormField";
import type { UseAvailabilityDraftResult } from "../../hooks/useAvailabilityDraft";
import {
  DAY_ORDER,
  generateSlotsForDay,
  hasValidAvailabilityWindow,
  SLOT_DURATION_OPTIONS,
} from "../../utils/helpers/availability";
import {
  ClinicSection,
  ClinicSectionHeader,
  ClinicSectionTitle,
  ClinicStack,
  DayCaption,
  DayCard,
  DayHeader,
  DayName,
  DaySummary,
  DayTitleWrap,
  ScheduleGrid,
  TimeRow,
  ToggleButton,
} from "./ClinicSettings.styles";
import { ButtonRow, Notice } from "./ClinicSettings.shared.styles";

type ClinicSettingsProps = UseAvailabilityDraftResult;

function ClinicSettings({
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
}: ClinicSettingsProps) {
  const { t } = useTranslation();

  return (
    <ClinicStack>
      <ClinicSection>
        <ClinicSectionHeader>
          <ClinicSectionTitle>{t("settings.clinic.title")}</ClinicSectionTitle>
          <ButtonRow>
            <CustomButton
              type="button"
              variant="outline"
              fullWidth={false}
              onClick={handleReset}
            >
              <CalendarClock size={16} />
              {t("settings.clinic.useDefaults")}
            </CustomButton>
            <CustomButton
              type="button"
              fullWidth={false}
              onClick={handleSave}
              disabled={!hasChanges}
            >
              <Save size={16} />
              {t("settings.clinic.save")}
            </CustomButton>
          </ButtonRow>
        </ClinicSectionHeader>

        <FormField
          as="select"
          label={t("settings.clinic.slotDuration")}
          name="slot-duration"
          value={String(draftSlotDurationMinutes)}
          onChange={(event) => {
            setDraftSlotDurationMinutes(Number(event.target.value));
          }}
        >
          {SLOT_DURATION_OPTIONS.map((minutes) => (
            <option key={minutes} value={minutes}>
              {t("settings.clinic.slotDurationOption", { minutes })}
            </option>
          ))}
        </FormField>
      </ClinicSection>

      <ClinicSection>
        <ClinicSectionTitle>
          {t("settings.clinic.weeklyHoursTitle")}
        </ClinicSectionTitle>

        <ScheduleGrid>
          {DAY_ORDER.map((dayKey) => {
            const day = draftSchedule[dayKey];
            const slotCount = generateSlotsForDay(
              day,
              draftSlotDurationMinutes,
            ).length;
            const hasValidRange = hasValidAvailabilityWindow(day);

            return (
              <DayCard key={dayKey} $enabled={day.enabled}>
                <DayHeader>
                  <DayTitleWrap>
                    <DayName>{t(`settings.days.${day.day}`)}</DayName>
                    <DayCaption>
                      {day.enabled
                        ? t("settings.clinic.available")
                        : t("settings.clinic.dayOff")}
                    </DayCaption>
                  </DayTitleWrap>
                  <ToggleButton
                    type="button"
                    $enabled={day.enabled}
                    onClick={() => updateDay(dayKey, "enabled", !day.enabled)}
                  >
                    {day.enabled
                      ? t("settings.clinic.enabled")
                      : t("settings.clinic.disabled")}
                  </ToggleButton>
                </DayHeader>

                <TimeRow>
                  <FormField
                    label={t("settings.clinic.start")}
                    type="time"
                    name={`${dayKey}-start`}
                    value={day.startTime}
                    disabled={!day.enabled}
                    onChange={(event) =>
                      updateDay(dayKey, "startTime", event.target.value)
                    }
                  />
                  <FormField
                    label={t("settings.clinic.end")}
                    type="time"
                    name={`${dayKey}-end`}
                    value={day.endTime}
                    disabled={!day.enabled}
                    onChange={(event) =>
                      updateDay(dayKey, "endTime", event.target.value)
                    }
                  />
                </TimeRow>

                <DaySummary>
                  {day.enabled && hasValidRange
                    ? t("settings.clinic.summary", {
                        count: slotCount,
                        start: day.startTime,
                        end: day.endTime,
                        duration: draftSlotDurationMinutes,
                      })
                    : t("settings.clinic.noAppointments")}
                </DaySummary>

                {day.enabled && !hasValidRange && (
                  <Notice $tone="warning">
                    {t("settings.clinic.invalidRange")}
                  </Notice>
                )}
              </DayCard>
            );
          })}
        </ScheduleGrid>
      </ClinicSection>

      <ClinicSection>
        <ClinicSectionTitle>
          {t("settings.clinic.daysOffTitle")}
        </ClinicSectionTitle>
        <DaysOffCalendar
          daysOff={draftDaysOff}
          weeklySchedule={draftSchedule}
          onToggle={toggleDayOff}
          onRangeSelect={selectDaysOffRange}
        />
      </ClinicSection>
    </ClinicStack>
  );
}

export default ClinicSettings;
