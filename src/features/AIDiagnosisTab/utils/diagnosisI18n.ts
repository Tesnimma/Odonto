import type { TFunction } from "i18next";
import type { Finding, SeverityLevel } from "../../../types/diagnosis.types";

type DiagnosisFindingField = "name" | "tooth" | "description";

export function getDiagnosisFindingText(
  t: TFunction,
  finding: Finding,
  field: DiagnosisFindingField,
) {
  if (field === "tooth" && finding.toothNumber) {
    return t("diagnosis.tooth", {
      number: finding.toothNumber,
      region: finding.toothRegion
        ? t(`diagnosis.toothRegion.${finding.toothRegion}`)
        : "",
    });
  }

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
