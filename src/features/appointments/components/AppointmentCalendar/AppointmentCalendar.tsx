import { useEffect, useMemo, useState } from "react";
import { Calendar, dateFnsLocalizer, type View } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS, fr } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import type { Appointment } from "../../../../types/appointment.types";
import { CalendarWrapper } from "./AppointmentCalendar.styles";
import CalendarToolbar from "./CalendarToolbar";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "../../../../redux/hooks";
import useIsMobile from "../../../../hooks/useIsMobile";

const locales = {
  en: enUS,
  fr: fr,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date: Date) => startOfWeek(date, { weekStartsOn: 1 }),
  getDay,
  locales,
});

interface CalendarEvent {
  id: number;
  title: string;
  start: Date;
  end: Date;
  resource: Appointment;
}

const CALENDAR_VIEWS: View[] = ["month", "week", "day"];
// A 7-column month grid is unusable on phones, so month is dropped on mobile
// and day becomes the fallback there.
const MOBILE_CALENDAR_VIEWS: View[] = ["week", "day"];

interface AppointmentCalendarProps {
  appointments: Appointment[];
  view: View;
  onViewChange: (view: View) => void;
  onSelectAppointment: (appointment: Appointment) => void;
  onSelectSlot: (start: Date) => void;
}

function AppointmentCalendar({
  appointments,
  view,
  onViewChange,
  onSelectAppointment,
  onSelectSlot,
}: AppointmentCalendarProps) {
  const { i18n } = useTranslation();
  const isMobile = useIsMobile();
  const slotDurationMinutes = useAppSelector(
    (state) => state.availability.slotDurationMinutes,
  );
  const [date, setDate] = useState(new Date());

  const availableViews = isMobile ? MOBILE_CALENDAR_VIEWS : CALENDAR_VIEWS;
  // Month isn't offered on mobile; render day instead so the grid stays usable.
  const effectiveView: View = isMobile && view === "month" ? "day" : view;

  // Persist the fallback when month becomes unavailable on mobile, so returning
  // to the calendar later doesn't restore an unusable month view.
  useEffect(() => {
    if (isMobile && view === "month") {
      onViewChange("day");
    }
  }, [isMobile, view, onViewChange]);
  const events: CalendarEvent[] = useMemo(
    () =>
      appointments.map((a) => {
        const start = new Date(a.appointmentDate);
        const end = new Date(
          start.getTime() + slotDurationMinutes * 60 * 1000,
        );
        return {
          id: a.id,
          title: a.patient?.fullName ?? "Unknown",
          start,
          end,
          resource: a,
        };
      }),
    [appointments, slotDurationMinutes],
  );

  const eventPropGetter = (event: CalendarEvent) => ({
    className: `status-${event.resource.status}`,
  });

  return (
    <CalendarWrapper>
      <Calendar
        localizer={localizer}
        culture={i18n.language}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: isMobile ? "70vh" : "600px" }}
        eventPropGetter={eventPropGetter}
        selectable
        views={availableViews}
        components={{ toolbar: CalendarToolbar }}
        onSelectEvent={(event) => onSelectAppointment(event.resource)}
        onSelectSlot={(slot) => onSelectSlot(slot.start as Date)}
        view={effectiveView}
        date={date}
        onView={onViewChange}
        onNavigate={(newDate) => setDate(newDate)}
        popup
      />
    </CalendarWrapper>
  );
}

export default AppointmentCalendar;
