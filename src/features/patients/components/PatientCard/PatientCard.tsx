import { Mail, Phone, MapPin, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Patient } from "../../../../types/patient.types";
import { truncate } from "../../../../utils/strings";
import {
  Card,
  CardName,
  CardInfoList,
  CardInfoItem,
  CardDivider,
  CardMeta,
  CardMetaRow,
  CardMetaLabel,
  CardMetaValue,
  CardHeader,
  DeleteButton,
} from "./PatientCard.styles";
import { useDeletePatientMutation } from "../../../../redux/api/patientApi";
import { useState } from "react";
import ConfirmModal from "../../../../components/ConfirmModal/ConfirmModal";

interface PatientCardProps {
  patient: Patient;
  onClick?: (patient: Patient) => void;
}

function PatientCard({ patient, onClick }: PatientCardProps) {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletePatient, { isLoading }] = useDeletePatientMutation();
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent opening the detail modal
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    await deletePatient(patient.id);
    setConfirmOpen(false);
  };
  return (
    <>
      <Card onClick={() => onClick?.(patient)}>
        <CardHeader>
          <CardName>{patient.fullName}</CardName>
          <DeleteButton
            onClick={handleDeleteClick}
            aria-label={`Delete ${patient.fullName}`}
          >
            <Trash2 size={16} />
          </DeleteButton>
        </CardHeader>

        <CardInfoList>
          <CardInfoItem>
            <Mail />
            {patient.email}
          </CardInfoItem>
          <CardInfoItem>
            <Phone />
            {patient.phone}
          </CardInfoItem>
          <CardInfoItem>
            <MapPin />
            {truncate(patient.address, 30)}
          </CardInfoItem>
        </CardInfoList>

        <CardDivider />

        <CardMeta>
          <CardMetaRow>
            <CardMetaLabel>{t("patients.bloodType")}</CardMetaLabel>
            <CardMetaValue>{patient.bloodType || "—"}</CardMetaValue>
          </CardMetaRow>
          <CardMetaRow>
            <CardMetaLabel>{t("patients.allergies")}</CardMetaLabel>
            <CardMetaValue>
              {patient.medicalHistory.allergies.length > 0
                ? patient.medicalHistory.allergies.join(", ")
                : t("patients.none")}
            </CardMetaValue>
          </CardMetaRow>
        </CardMeta>
      </Card>
      <ConfirmModal
        isOpen={confirmOpen}
        title={t("patients.deleteTitle")}
        message={t("patients.deleteMessage", { name: patient.fullName })}
        confirmText={t("patients.deleteConfirm")}
        cancelText={t("patients.deleteCancel")}
        loading={isLoading}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}

export default PatientCard;
