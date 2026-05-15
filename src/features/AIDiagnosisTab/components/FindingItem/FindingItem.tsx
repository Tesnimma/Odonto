import type { MouseEvent } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import type {
  Finding,
  ValidationState,
} from "../../../../types/diagnosis.types";
import {
  ItemContainer,
  Header,
  FindingName,
  SeverityBadge,
  HeaderActions,
  ValidationActions,
  ValidationIconButton,
  ToothReference,
  ConfidenceContainer,
  ConfidenceLabel,
  ConfidenceBar,
  ConfidenceFill,
} from "./FindingItem.styles";
import {
  getDiagnosisFindingText,
  getDiagnosisSeverityLabel,
} from "../../utils/diagnosisI18n";

interface FindingItemProps {
  finding: Finding;
  isSelected: boolean;
  validation?: ValidationState;
  onConfirm: () => void;
  onReject: () => void;
  onSelect: () => void;
}

function FindingItem({
  finding,
  isSelected,
  validation,
  onConfirm,
  onReject,
  onSelect,
}: FindingItemProps) {
  const { t } = useTranslation();
  const validationStatus = validation?.confirmed
    ? true
    : validation?.rejected
      ? false
      : undefined;
  const containerStatus: "confirmed" | "rejected" | "none" =
    validation?.confirmed
      ? "confirmed"
      : validation?.rejected
        ? "rejected"
        : "none";
  const findingName = getDiagnosisFindingText(t, finding, "name");
  const toothLabel = getDiagnosisFindingText(t, finding, "tooth");
  const severityLabel = getDiagnosisSeverityLabel(t, finding.severity);
  const handleConfirmClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onConfirm();
  };
  const handleRejectClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onReject();
  };

  return (
    <ItemContainer
      $isSelected={isSelected}
      $status={containerStatus}
      onClick={onSelect}
    >
      <Header>
        <FindingName>{findingName}</FindingName>
        <HeaderActions>
          <SeverityBadge $severity={finding.severity}>
            {severityLabel}
          </SeverityBadge>
          <ValidationActions>
            <ValidationIconButton
              type="button"
              $type="confirm"
              $active={validationStatus === true}
              onClick={handleConfirmClick}
            >
              <CheckCircle2 size={21} strokeWidth={2.25} />
            </ValidationIconButton>
            <ValidationIconButton
              type="button"
              $type="reject"
              $active={validationStatus === false}
              onClick={handleRejectClick}
              aria-label={t("diagnosis.validation.rejectFinding", {
                name: findingName,
              })}
              title={t("diagnosis.validation.rejectFinding", {
                name: findingName,
              })}
            >
              <XCircle size={21} strokeWidth={2.25} />
            </ValidationIconButton>
          </ValidationActions>
        </HeaderActions>
      </Header>

      <ToothReference>{toothLabel}</ToothReference>

      <ConfidenceContainer>
        <ConfidenceLabel>
          {Math.round(finding.confidence * 100)}%
        </ConfidenceLabel>
        <ConfidenceBar>
          <ConfidenceFill $percentage={finding.confidence * 100} />
        </ConfidenceBar>
      </ConfidenceContainer>
    </ItemContainer>
  );
}

export default FindingItem;
