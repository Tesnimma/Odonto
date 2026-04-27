import type { TFunction } from "i18next";
import type { Finding, SeverityLevel } from "../../../types/diagnosis.types";

type DiagnosisFindingField = "name" | "tooth" | "description";

export function getDiagnosisFindingText(
  t: TFunction,
  finding: Finding,
  field: DiagnosisFindingField,
) {
  const translationKey = `diagnosis.findings.${finding.findingKey}.${field}`;
  const fallbackText = finding[field];

  if (fallbackText) {
    return t(translationKey, {
      defaultValue: fallbackText,
    });
  }

  return t(translationKey);
}

export function getDiagnosisSeverityLabel(
  t: TFunction,
  severity: SeverityLevel,
) {
  return t(`diagnosis.severity.${severity}`, {
    defaultValue: severity,
  });
}
