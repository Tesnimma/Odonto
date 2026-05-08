import type { TFunction } from "i18next";
import type { Finding, SeverityLevel } from "../../../types/diagnosis.types";

type DiagnosisFindingField = "name" | "tooth" | "description";

export function getDiagnosisFindingText(
  t: TFunction,
  finding: Finding,
  field: DiagnosisFindingField,
) {
  return t(`diagnosis.findings.${finding.findingKey}.${field}`);
}

export function getDiagnosisSeverityLabel(
  t: TFunction,
  severity: SeverityLevel,
) {
  return t(`diagnosis.severity.${severity}`, {
    defaultValue: severity,
  });
}
