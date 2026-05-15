import { Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Appointment } from "../../../../types/appointment.types";
import Badge from "../../../../components/Badge/Badge";
import { decodeNotes, truncate } from "../../../../utils/strings";
import {
  TableWrapper,
  Table,
  THead,
  TBody,
  TRow,
  PatientName,
  DateText,
  TimeText,
  NotesText,
  Actions,
  IconButton,
  TTitle,
  TLine,
} from "./AppointmentTable.styles";
import { APPOINTMENT_STATUS_VARIANT } from "../../../../config/enums/appointment.enums";

interface AppointmentTableProps {
  appointments: Appointment[];
  onView: (appointment: Appointment) => void;
  onEdit: (appointment: Appointment) => void;
  onDelete: (appointment: Appointment) => void;
}

function AppointmentTable({
  appointments,
  onView,
  onEdit,
  onDelete,
}: AppointmentTableProps) {
  const { t, i18n } = useTranslation();
  function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString(i18n.language, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function formatTime(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleTimeString(i18n.language, {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <TableWrapper>
      <Table>
        <THead>
          <tr>
            <TTitle>{t("appointments.table.patient")}</TTitle>
            <TTitle>{t("appointments.table.dateTime")}</TTitle>
            <TTitle>{t("appointments.table.status")}</TTitle>
            <TTitle>{t("appointments.table.notes")}</TTitle>
            <TTitle>{t("appointments.table.actions")}</TTitle>
          </tr>
        </THead>
        <TBody>
          {appointments.map((appointment) => (
            <TLine key={appointment.id} onClick={() => onView(appointment)}>
              <TRow>
                <PatientName>
                  {appointment.patient?.fullName ?? "—"}
                </PatientName>
              </TRow>
              <TRow>
                <DateText>{formatDate(appointment.appointmentDate)}</DateText>
                <TimeText>{formatTime(appointment.appointmentDate)}</TimeText>
              </TRow>
              <TRow>
                <Badge
                  label={t(`appointments.status.${appointment.status}`)}
                  variant={APPOINTMENT_STATUS_VARIANT[appointment.status]}
                />
              </TRow>
              <TRow>
                <NotesText>
                  {truncate(decodeNotes(appointment.notes), 40) || "—"}
                </NotesText>
              </TRow>
              <TRow>
                <Actions onClick={(e) => e.stopPropagation()}>
                  <IconButton
                    onClick={() => onEdit(appointment)}
                    aria-label="Edit appointment"
                  >
                    <Pencil size={14} />
                  </IconButton>
                  <IconButton
                    $danger
                    aria-label="Delete appointment"
                    onClick={() => onDelete(appointment)}
                  >
                    <Trash2 size={14} />
                  </IconButton>
                </Actions>
              </TRow>
            </TLine>
          ))}
        </TBody>
      </Table>
    </TableWrapper>
  );
}

export default AppointmentTable;
