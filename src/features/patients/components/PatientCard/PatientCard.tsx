import { Mail, Phone, MapPin } from "lucide-react";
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
} from "./PatientCard.styles";

interface PatientCardProps {
  patient: Patient;
  onClick?: (patient: Patient) => void;
}

function PatientCard({ patient, onClick }: PatientCardProps) {
  const { t } = useTranslation();

  return (
    <Card onClick={() => onClick?.(patient)}>
      <CardName>{patient.fullName}</CardName>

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
          <CardMetaValue>{patient.medicalHistory.allergies.length > 0 ? patient.medicalHistory.allergies.join(", ") : t("patients.none")}</CardMetaValue>
        </CardMetaRow>
      </CardMeta>
    </Card>
  );
}

export default PatientCard;