import { ClipboardList, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Appointment } from "../../../../types/appointment.types";
import Badge from "../../../../components/Badge/Badge";
import {
  TableWrapper,
  Table,
  THead,
  TBody,
  TRow,
  PatientName,
  DateText,
  TimeText,
  Actions,
  IconButton,
  SpinnerIcon,
  TTitle,
  TLine,
} from "./AppointmentTable.styles";
import { APPOINTMENT_STATUS_VARIANT } from "../../../../config/enums/appointment.enums";
import { useRole } from "../../../../hooks/useRole";

interface AppointmentTableProps {
  appointments: Appointment[];
  onView: (appointment: Appointment) => void;
  onEdit: (appointment: Appointment) => void;
  onDelete: (appointment: Appointment) => void;
  onOpenSummary: (appointment: Appointment) => void;
  busyNoteId?: number | null;
}

function AppointmentTable({
  appointments,
  onView,
  onEdit,
  onDelete,
  onOpenSummary,
  busyNoteId,
}: AppointmentTableProps) {
  const { t, i18n } = useTranslation();
  const { isAssistant } = useRole();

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
            {!isAssistant && (
              <TTitle>{t("appointments.table.summary")}</TTitle>
            )}
            <TTitle>{t("appointments.table.actions")}</TTitle>
          </tr>
        </THead>
        <TBody>
          {appointments.map((appointment) => {
            const summaryReady = appointment.latestNoteStatus === "completed";
            return (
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
                {!isAssistant && (
                  <TRow>
                    <Actions onClick={(e) => e.stopPropagation()}>
                      <IconButton
                        $secondary={summaryReady}
                        disabled={!summaryReady || busyNoteId != null}
                        aria-label={
                          summaryReady
                            ? t("appointments.table.viewSummary")
                            : t("appointments.table.noSummary")
                        }
                        title={
                          summaryReady
                            ? t("appointments.table.viewSummary")
                            : t("appointments.table.noSummary")
                        }
                        onClick={() => onOpenSummary(appointment)}
                      >
                        {busyNoteId === appointment.id ? (
                          <SpinnerIcon size={14} />
                        ) : (
                          <ClipboardList size={14} />
                        )}
                      </IconButton>
                    </Actions>
                  </TRow>
                )}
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
            );
          })}
        </TBody>
      </Table>
    </TableWrapper>
  );
}

export default AppointmentTable;
