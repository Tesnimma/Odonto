import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { differenceInDays, parseISO } from "date-fns";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import { ROUTES, DASHBOARD_ROUTES } from "../../../../config/constants/routes";
import type { LatestPendingDiagnosis } from "../../../../types/dashboard.types";
import {
  Card,
  Header,
  Title,
  TableWrapper,
  Table,
  Th,
  Td,
  Row,
  PatientName,
  TimeAgo,
  ConfidenceDot,
  CheckButton,
} from "./PendingDiagnosesList.styles";

interface PendingDiagnosesListProps {
  items: LatestPendingDiagnosis[];
}

type ConfidenceTone = "green" | "orange" | "red" | "gray";

function normalizeConfidence(value: number): number {
  return value <= 1 ? value * 100 : value;
}

function confidenceTone(value: number): ConfidenceTone {
  if (value >= 80) return "green";
  if (value >= 50) return "orange";
  return "red";
}

function formatConfidence(value: number): string {
  return `${value.toFixed(1)}%`;
}

function renderConfidence(value: number | null) {
  if (value == null) {
    return <ConfidenceDot $tone="gray">—</ConfidenceDot>;
  }

  const confidence = normalizeConfidence(value);

  return (
    <ConfidenceDot $tone={confidenceTone(confidence)}>
      {formatConfidence(confidence)}
    </ConfidenceDot>
  );
}

function daysSince(iso: string): number {
  try {
    const diff = differenceInDays(new Date(), parseISO(iso));
    return Math.max(0, diff);
  } catch {
    return 0;
  }
}

function PendingDiagnosesList({ items }: PendingDiagnosesListProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const visible = items.slice(0, 5);

  const openDiagnosisTab = (patientId: number) => {
    navigate(
      `${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.PATIENTS}?patientId=${patientId}&tab=diagnosis`,
    );
  };

  return (
    <Card>
      <Header>
        <Title>{t("dashboard.pendingDiagnoses.title")}</Title>
      </Header>

      {visible.length === 0 ? (
        <EmptyState icon="" message={t("dashboard.pendingDiagnoses.empty")} />
      ) : (
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <Th>{t("dashboard.pendingDiagnoses.patient")}</Th>
                <Th>{t("dashboard.pendingDiagnoses.createdAt")}</Th>
                <Th>{t("dashboard.pendingDiagnoses.confidence")}</Th>
                <Th>{t("dashboard.diagnoses.action")}</Th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <Row key={item.id}>
                  <Td>
                    <PatientName>{item.patient_name}</PatientName>
                  </Td>
                  <Td>
                    <TimeAgo>
                      {t("dashboard.diagnoses.daysAgo", {
                        count: daysSince(item.created_at),
                      })}
                    </TimeAgo>
                  </Td>
                  <Td>
                    {renderConfidence(item.avg_confidence)}
                  </Td>
                  <Td>
                    <CheckButton
                      type="button"
                      onClick={() => openDiagnosisTab(item.patient_id)}
                    >
                      {t("dashboard.diagnoses.action")}
                    </CheckButton>
                  </Td>
                </Row>
              ))}
            </tbody>
          </Table>
        </TableWrapper>
      )}
    </Card>
  );
}

export default PendingDiagnosesList;
