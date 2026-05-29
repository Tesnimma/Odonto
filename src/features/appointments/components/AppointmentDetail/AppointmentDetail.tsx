import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Mic, MicOff } from "lucide-react";
import type { Appointment } from "../../../../types/appointment.types";
import Badge from "../../../../components/Badge/Badge";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import { decodeNotes } from "../../../../utils/strings";
import {
  Wrapper,
  InfoGrid,
  InfoItem,
  InfoLabel,
  InfoValue,
  NotesBox,
  Footer,
  MicButton,
  RecordingArea,
  RecordingStatus,
  RecordingError,
} from "./AppointmentDetail.styles";
import { APPOINTMENT_STATUS_VARIANT } from "../../../../config/enums/appointment.enums";
import useAudioRecorder from "../../../../hooks/useAudioRecorder";
import { useCreateAppointmentNoteMutation } from "../../../../redux/api/appointmentApi";
import { useRole } from "../../../../hooks/useRole";

interface AppointmentDetailProps {
  appointment: Appointment;
  onEdit: () => void;
}

function AppointmentDetail({ appointment, onEdit }: AppointmentDetailProps) {
  const { t, i18n } = useTranslation();
  const { isDentist } = useRole();
  const { isRecording, startRecording, stopRecording, error } =
    useAudioRecorder();
  const [createAppointmentNote, { isLoading: isUploading }] =
    useCreateAppointmentNoteMutation();
  const [uploadError, setUploadError] = useState<string | null>(null);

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

  const handleMicClick = async () => {
    if (isUploading) return;

    if (isRecording) {
      const blob = await stopRecording();
      if (!blob) return;
      setUploadError(null);
      try {
        await createAppointmentNote({
          id: appointment.id,
          audio: blob,
          language: i18n.language,
        }).unwrap();
      } catch {
        setUploadError(t("errors.default"));
      }
      return;
    }

    setUploadError(null);
    await startRecording();
  };

  const micLabel = isRecording
    ? t("appointments.detail.stop_recording")
    : t("appointments.detail.start_recording");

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
          <NotesBox>{decodeNotes(appointment.notes)}</NotesBox>
        </InfoItem>
      )}

      <Footer>
        {isDentist && (
          <RecordingArea>
            <MicButton
              type="button"
              onClick={handleMicClick}
              disabled={isUploading}
              $isRecording={isRecording}
              $isProcessing={isUploading}
              aria-label={micLabel}
              title={micLabel}
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            </MicButton>
            {isUploading && (
              <RecordingStatus>
                {t("appointments.detail.processing_transcript")}
              </RecordingStatus>
            )}
            {!isUploading && isRecording && (
              <RecordingStatus>
                {t("appointments.detail.stop_recording")}
              </RecordingStatus>
            )}
            {(error || uploadError) && (
              <RecordingError>
                {uploadError ?? t("errors.default")}
              </RecordingError>
            )}
          </RecordingArea>
        )}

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
