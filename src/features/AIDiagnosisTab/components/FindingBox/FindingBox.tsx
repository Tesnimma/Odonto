import { useTranslation } from "react-i18next";
import {
  BoxGroup,
  BoxRect,
  BoxLabel,
  LabelBackground,
} from "./FindingBox.styles";
import type { Finding } from "../../../../types/diagnosis.types";
import { getDiagnosisFindingText } from "../../utils/diagnosisI18n";

interface FindingBoxProps {
  finding: Finding;
  isSelected: boolean;
  onClick: () => void;
}

function FindingBox({ finding, isSelected, onClick }: FindingBoxProps) {
  const { t } = useTranslation();
  const { bbox, severity } = finding;
  const translatedName = getDiagnosisFindingText(t, finding, "name");
  const labelHeight = 20;
  const labelWidth = Math.max(100, translatedName.length * 7);
  const labelX = bbox.x + bbox.width / 2 - labelWidth / 2;
  const labelY = Math.max(10, bbox.y - labelHeight - 4);
  const textX = labelX + labelWidth / 2;
  const textY = labelY + labelHeight / 2 + 4;

  return (
    <BoxGroup onClick={onClick}>
      <LabelBackground
        $severity={severity}
        x={labelX}
        y={labelY}
        width={labelWidth}
        height={labelHeight}
        rx={4}
      />

      <BoxLabel $severity={severity} x={textX} y={textY} textAnchor="middle">
        {translatedName}
      </BoxLabel>

      <BoxRect
        $severity={severity}
        $isSelected={isSelected}
        x={bbox.x}
        y={bbox.y}
        width={bbox.width}
        height={bbox.height}
        rx={2}
      />
    </BoxGroup>
  );
}

export default FindingBox;
