import { useTranslation } from "react-i18next";
import type { Appointment } from "../../../../types/appointment.types";
import Badge from "../../../../components/Badge/Badge";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import {
  Wrapper,
  InfoGrid,
  InfoItem,
  InfoLabel,
  InfoValue,
  NotesBox,
  Footer,
} from "./AppointmentDetail.styles";
import { APPOINTMENT_STATUS_VARIANT } from "../../../../config/enums/appointment.enums";
import i18n from "../../../../i18n";


function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString(i18n.language, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatTime(dateStr: string) {
  return new Date(dateStr).toLocaleTimeString(i18n.language, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface AppointmentDetailProps {
  appointment: Appointment;
  onEdit: () => void;
  onClose: () => void;
}

function AppointmentDetail({ appointment, onEdit, onClose }: AppointmentDetailProps) {
  const { t} = useTranslation();

  return (
    <Wrapper>
      <InfoGrid>
        <InfoItem>
          <InfoLabel>{t("appointments.detail.patient")}</InfoLabel>
          <InfoValue>{appointment.patient?.fullName ?? "—"}</InfoValue>
        </InfoItem>
        <InfoItem>
          <InfoLabel>{t("appointments.detail.status")}</InfoLabel>
          <Badge
            label={t(`appointments.status.${appointment.status}`)}
            variant={APPOINTMENT_STATUS_VARIANT[appointment.status]}
          />
        </InfoItem>
        <InfoItem>
          <InfoLabel>{t("appointments.detail.date")}</InfoLabel>
          <InfoValue>{formatDate(appointment.appointmentDate)}</InfoValue>
        </InfoItem>
        <InfoItem>
          <InfoLabel>{t("appointments.detail.time")}</InfoLabel>
          <InfoValue>{formatTime(appointment.appointmentDate)}</InfoValue>
        </InfoItem>
        {appointment.patient?.phone && (
          <InfoItem>
            <InfoLabel>{t("appointments.detail.phone")}</InfoLabel>
            <InfoValue>{appointment.patient.phone}</InfoValue>
          </InfoItem>
        )}
        {appointment.patient?.email && (
          <InfoItem>
            <InfoLabel>{t("appointments.detail.email")}</InfoLabel>
            <InfoValue>{appointment.patient.email}</InfoValue>
          </InfoItem>
        )}
      </InfoGrid>

      {appointment.notes && (
        <InfoItem>
          <InfoLabel>{t("appointments.detail.notes")}</InfoLabel>
          <NotesBox>{appointment.notes}</NotesBox>
        </InfoItem>
      )}

      <Footer>
        <CustomButton
          variant="outline"
          size="md"
          fullWidth={false}
          onClick={onClose}
        >
          {t("appointments.detail.close")}
        </CustomButton>
        <CustomButton
          variant="primary"
          size="md"
          fullWidth={false}
          onClick={onEdit}
        >
          {t("appointments.detail.edit")}
        </CustomButton>
      </Footer>
    </Wrapper>
  );
}

export default AppointmentDetail;