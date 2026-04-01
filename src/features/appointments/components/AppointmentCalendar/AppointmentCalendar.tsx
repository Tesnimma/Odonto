import { useMemo, useState } from "react";
import { Calendar, dateFnsLocalizer, type View } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS, fr } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import type { Appointment } from "../../../../types/appointment.types";
import { CalendarWrapper } from "./AppointmentCalendar.styles";
import { useTranslation } from "react-i18next";

const locales = {
  "en-US": enUS,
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

interface AppointmentCalendarProps {
  appointments: Appointment[];
  onSelectAppointment: (appointment: Appointment) => void;
}

function AppointmentCalendar({
  appointments,
  onSelectAppointment,
}: AppointmentCalendarProps) {
  const { i18n } = useTranslation();
  const [view, setView] = useState<View>("month");
  const [date, setDate] = useState(new Date());
  const events: CalendarEvent[] = useMemo(
    () =>
      appointments.map((a) => {
        const start = new Date(a.appointmentDate);
        const end = new Date(start.getTime() + 30 * 60 * 1000); // 30 min default
        return {
          id: a.id,
          title: a.patient?.fullName ?? "Unknown",
          start,
          end,
          resource: a,
        };
      }),
    [appointments],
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
        style={{ height: "600px" }}
        eventPropGetter={eventPropGetter}
        onSelectEvent={(event) => onSelectAppointment(event.resource)}
        view={view}
        date={date}
        onView={(newView) => setView(newView)}
        onNavigate={(newDate) => setDate(newDate)}
        popup
      />
    </CalendarWrapper>
  );
}

export default AppointmentCalendar;
