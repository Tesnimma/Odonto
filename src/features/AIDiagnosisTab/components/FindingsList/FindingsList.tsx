import { useTranslation } from "react-i18next";
import {
  ListContainer,
  ListHeader,
  ListTitle,
  CountBadge,
  FindingsListScroll,
  EmptyMessage,
} from "./FindingsList.styles";
import type { Finding, FindingValidation } from "../../../../types/diagnosis.types";
import FindingItem from "../FindingItem/FindingItem";

interface FindingsListProps {
  findings: Finding[];
  selectedFindingId?: number | null;
  validations: FindingValidation;
  onSelectFinding: (findingId: number) => void;
  onConfirmFinding: (findingId: number) => void;
  onRejectFinding: (findingId: number) => void;
}

function FindingsList({
  findings,
  validations,
  onConfirmFinding,
  onRejectFinding,
}: FindingsListProps) {
  const { t } = useTranslation();

  return (
    <ListContainer>
      <ListHeader>
        <ListTitle>
          {t("diagnosis.findingsList.title")}
          <CountBadge>{findings.length}</CountBadge>
        </ListTitle>
      </ListHeader>

      {findings.length > 0 ? (
        <FindingsListScroll>
          {findings.map((finding) => (
            <FindingItem
              key={finding.id}
              finding={finding}
              validation={validations[finding.id]}
              onConfirm={() => onConfirmFinding(finding.id)}
              onReject={() => onRejectFinding(finding.id)} isSelected={false}            />
          ))}
        </FindingsListScroll>
      ) : (
        <EmptyMessage>{t("diagnosis.findingsList.empty")}</EmptyMessage>
      )}
    </ListContainer>
  );
}

export default FindingsList;
