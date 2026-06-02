import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Event, ToolbarProps, View } from "react-big-calendar";
import useIsMobile from "../../../../hooks/useIsMobile";
import {
  ToolbarBar,
  Side,
  Center,
  ArrowButton,
  Label,
  TodayButton,
  ViewSwitch,
  ViewButton,
} from "./CalendarToolbar.styles";

// The views offered by the switcher, in display order. Mobile drops month to
// mirror the `views` passed to the Calendar (a month grid is unusable there).
const VIEW_OPTIONS: View[] = ["month", "week", "day"];
const MOBILE_VIEW_OPTIONS: View[] = ["week", "day"];

function CalendarToolbar<TEvent extends object = Event>({
  label,
  view,
  onNavigate,
  onView,
}: ToolbarProps<TEvent>) {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const viewOptions = isMobile ? MOBILE_VIEW_OPTIONS : VIEW_OPTIONS;

  return (
    <ToolbarBar>
      <Side>
        <TodayButton type="button" onClick={() => onNavigate("TODAY")}>
          {t("appointments.calendar.today")}
        </TodayButton>
      </Side>

      <Center>
        <ArrowButton
          type="button"
          aria-label={t("appointments.calendar.previous")}
          onClick={() => onNavigate("PREV")}
        >
          <ChevronLeft size={18} />
        </ArrowButton>
        <Label>{label}</Label>
        <ArrowButton
          type="button"
          aria-label={t("appointments.calendar.next")}
          onClick={() => onNavigate("NEXT")}
        >
          <ChevronRight size={18} />
        </ArrowButton>
      </Center>

      <Side $align="end">
        <ViewSwitch>
          {viewOptions.map((option) => (
            <ViewButton
              key={option}
              type="button"
              $active={view === option}
              onClick={() => onView(option)}
            >
              {t(`appointments.calendar.${option}`)}
            </ViewButton>
          ))}
        </ViewSwitch>
      </Side>
    </ToolbarBar>
  );
}

export default CalendarToolbar;
