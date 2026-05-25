import type {
  BackendDiagnosisStatus,
  DiagnosisFindingKey,
  Finding,
  RawAiFinding,
  RawDiagnosis,
  SeverityLevel,
} from "../../../types/diagnosis.types";

const CLASS_NAME_TO_KEY: Record<string, DiagnosisFindingKey> = {
  Caries: "Caries",
  Crown: "Crown",
  Filling: "Filling",
  Implant: "Implant",
  "Missing teeth": "MissingTeeth",
  "Periapical lesion": "PeriapicalLesion",
  "Root Canal Treatment": "RootCanalTreatment",
  "Root Piece": "RootPiece",
  "Impacted tooth": "ImpactedTooth",
};

const SEVERITY_MAP: Record<DiagnosisFindingKey, SeverityLevel> = {
  Caries: "urgent",
  PeriapicalLesion: "urgent",
  ImpactedTooth: "urgent",
  RootPiece: "urgent",
  MissingTeeth: "moderate",
  RootCanalTreatment: "moderate",
  Crown: "watch",
  Filling: "watch",
  Implant: "watch",
};

function mapRawFinding(raw: RawAiFinding, index: number): Finding {
  const findingKey = CLASS_NAME_TO_KEY[raw.class_name] ?? "Filling";

  return {
    id: index + 1,
    findingKey,
    severity: SEVERITY_MAP[findingKey],
    confidence: raw.confidence,
    bbox: {
      x: raw.bbox.x1,
      y: raw.bbox.y1,
      width: raw.bbox.x2 - raw.bbox.x1,
      height: raw.bbox.y2 - raw.bbox.y1,
    },
  };
}

export function mapDiagnosis(raw: RawDiagnosis) {
  return {
    id: raw.id,
    radiographId: raw.radiograph_id,
    status: raw.status as BackendDiagnosisStatus,
    dentistNotes: raw.dentist_notes,
    createdAt: raw.created_at,
    findings: (Array.isArray(raw.ai_diagnosis) ? raw.ai_diagnosis : []).map(
      mapRawFinding,
    ),
  };
}

export type MappedDiagnosis = ReturnType<typeof mapDiagnosis>;
