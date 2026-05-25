import { useTranslation } from "react-i18next";
import type { AppointmentNoteSummary } from "../../../../types/appointment.types";
import {
  Wrapper,
  Title,
  Section,
  SectionLabel,
  SectionValue,
  PrescriptionList,
  PrescriptionItem,
  EmptyValue,
} from "./AppointmentSummary.styles";

interface AppointmentSummaryProps {
  summary: AppointmentNoteSummary | null | undefined;
}

const TEXT_FIELDS: (keyof AppointmentNoteSummary)[] = [
  "chief_complaint",
  "clinical_examination",
  "diagnosis",
  "treatment_performed",
  "treatment_plan",
  "follow_up",
  "patient_instructions",
];

function AppointmentSummary({ summary }: AppointmentSummaryProps) {
  const { t } = useTranslation();

  if (summary == null) {
    return null;
  }

  const rawPrescriptions = summary.prescriptions;
  let prescriptions: string[];
  if (Array.isArray(rawPrescriptions)) {
    prescriptions = rawPrescriptions;
  } else if (typeof rawPrescriptions === "string") {
    prescriptions = rawPrescriptions
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  } else {
    prescriptions = [];
  }

  const renderTextField = (field: keyof AppointmentNoteSummary) => {
    const value = summary[field] as string | undefined;
    return (
      <Section key={field}>
        <SectionLabel>{t(`appointments.summary.${field}`)}</SectionLabel>
        {value && value.trim() ? (
          <SectionValue>{value}</SectionValue>
        ) : (
          <SectionValue>
            <EmptyValue>{t("appointments.summary.empty")}</EmptyValue>
          </SectionValue>
        )}
      </Section>
    );
  };

  return (
    <Wrapper>
      <Title>{t("appointments.summary.title")}</Title>

      {TEXT_FIELDS.slice(0, 5).map(renderTextField)}

      <Section>
        <SectionLabel>{t("appointments.summary.prescriptions")}</SectionLabel>
        {prescriptions.length > 0 ? (
          <PrescriptionList>
            {prescriptions.map((item, index) => (
              <PrescriptionItem key={`${item}-${index}`}>
                {item}
              </PrescriptionItem>
            ))}
          </PrescriptionList>
        ) : (
          <SectionValue>
            <EmptyValue>{t("appointments.summary.empty")}</EmptyValue>
          </SectionValue>
        )}
      </Section>

      {TEXT_FIELDS.slice(5).map(renderTextField)}
    </Wrapper>
  );
}

export default AppointmentSummary;
