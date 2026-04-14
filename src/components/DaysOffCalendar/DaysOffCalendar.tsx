import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameMonth,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { enUS, fr } from "date-fns/locale";
import type { WeeklyAvailability } from "../../types/availability.types";
import { getWeekdayKeyFromDate } from "../../utils/helpers/availability";
import {
  CalendarEmptyState,
  CalendarGrid,
  CalendarShell,
  CalendarToolbar,
  DayButton,
  DayNumber,
  MonthLabel,
  NavButton,
  NavButtons,
  ToolbarActions,
  WeekdayLabel,
  WeekdayRow,
} from "./DaysOffCalendar.styles";

interface DaysOffCalendarProps {
  daysOff: string[];
  weeklySchedule: WeeklyAvailability;
  onToggle: (date: string) => void;
  onRangeSelect: (dates: string[]) => void;
}

const DAY_FORMAT = "yyyy-MM-dd";

function toIsoDate(date: Date) {
  return format(date, DAY_FORMAT);
}

function getRangeDates(startDate: string, endDate: string) {
  const [rangeStart, rangeEnd] =
    startDate <= endDate ? [startDate, endDate] : [endDate, startDate];
  const start = parseISO(rangeStart);
  const end = parseISO(rangeEnd);

  return eachDayOfInterval({ start, end }).map((date) => toIsoDate(date));
}

function DaysOffCalendar({
  daysOff,
  weeklySchedule,
  onToggle,
  onRangeSelect,
}: DaysOffCalendarProps) {
  const { i18n, t } = useTranslation();
  const [currentMonth, setCurrentMonth] = useState(() =>
    startOfMonth(new Date()),
  );
  const [dragStartDate, setDragStartDate] = useState<string | null>(null);
  const [dragEndDate, setDragEndDate] = useState<string | null>(null);

  const locale = i18n.language.startsWith("fr") ? fr : enUS;
  const daysOffSet = useMemo(() => new Set(daysOff), [daysOff]);

  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const weekdayLabels = useMemo(() => {
    const weekStart = startOfWeek(new Date(2024, 0, 1), { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, index) =>
      format(addDays(weekStart, index), "EEE", { locale }),
    );
  }, [locale]);

  const monthLabel = format(currentMonth, "MMMM yyyy", { locale });
  const today = startOfDay(new Date());

  const handleMonthChange = (direction: "prev" | "next") => {
    setDragStartDate(null);
    setDragEndDate(null);
    setCurrentMonth((current) =>
      direction === "prev" ? subMonths(current, 1) : addMonths(current, 1),
    );
  };

  const handleDayMouseDown = (date: string) => {
    setDragStartDate(date);
    setDragEndDate(date);
  };

  const handleDayMouseEnter = (date: string) => {
    if (dragStartDate) {
      setDragEndDate(date);
    }
  };

  const handleDayMouseUp = (date: string) => {
    if (!dragStartDate) {
      return;
    }

    if (dragStartDate === date) {
      onToggle(date);
    } else {
      onRangeSelect(getRangeDates(dragStartDate, date));
    }

    setDragStartDate(null);
    setDragEndDate(null);
  };

  return (
    <CalendarShell>
      <CalendarToolbar>
        <MonthLabel>{monthLabel}</MonthLabel>
        <ToolbarActions>
          <NavButtons>
            <NavButton
              type="button"
              onClick={() => handleMonthChange("prev")}
              aria-label="Previous month"
            >
              <ChevronLeft size={18} />
            </NavButton>
            <NavButton
              type="button"
              onClick={() => handleMonthChange("next")}
              aria-label="Next month"
            >
              <ChevronRight size={18} />
            </NavButton>
          </NavButtons>
        </ToolbarActions>
      </CalendarToolbar>

      <WeekdayRow>
        {weekdayLabels.map((label) => (
          <WeekdayLabel key={label}>{label}</WeekdayLabel>
        ))}
      </WeekdayRow>

      <CalendarGrid>
        {calendarDays.map((date) => {
          const dateKey = toIsoDate(date);
          const dayKey = getWeekdayKeyFromDate(dateKey);
          const isSelected = daysOffSet.has(dateKey);
          const isWeekdayDisabled = !weeklySchedule[dayKey].enabled;
          const isOutsideMonth = !isSameMonth(date, currentMonth);
          const isPast = isBefore(date, today);
          const isPreview =
            !!dragStartDate &&
            !!dragEndDate &&
            dateKey >= (dragStartDate < dragEndDate ? dragStartDate : dragEndDate) &&
            dateKey <= (dragStartDate > dragEndDate ? dragStartDate : dragEndDate) &&
            dragStartDate !== dragEndDate &&
            !isSelected;

          return (
            <DayButton
              key={dateKey}
              type="button"
              $selected={isSelected}
              $weekdayDisabled={isWeekdayDisabled}
              $outsideMonth={isOutsideMonth}
              $past={isPast}
              $preview={isPreview}
              onMouseDown={(event) => {
                event.preventDefault();
                handleDayMouseDown(dateKey);
              }}
              onMouseEnter={() => handleDayMouseEnter(dateKey)}
              onMouseUp={() => handleDayMouseUp(dateKey)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onToggle(dateKey);
                }
              }}
              aria-pressed={isSelected}
            >
              <DayNumber>{format(date, "d", { locale })}</DayNumber>
            </DayButton>
          );
        })}
      </CalendarGrid>

      {daysOff.length === 0 && (
        <CalendarEmptyState>{t("settings.clinic.daysOffEmpty")}</CalendarEmptyState>
      )}
    </CalendarShell>
  );
}

export default DaysOffCalendar;
