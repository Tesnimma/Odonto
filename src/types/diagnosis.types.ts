export type SeverityLevel = "urgent" | "moderate" | "watch";

export type DiagnosisFindingKey =
  | "Caries"
  | "Crown"
  | "Filling"
  | "Implant"
  | "MissingTeeth"
  | "PeriapicalLesion"
  | "RootCanalTreatment"
  | "RootPiece"
  | "ImpactedTooth";

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Finding {
  id: number;
  findingKey: DiagnosisFindingKey;
  severity: SeverityLevel;
  confidence: number;
  bbox: BoundingBox;
}

export type DiagnosisStatus = "processing" | "pending_review" | "done";

export interface RawAiFinding {
  class_id: number;
  class_name: string;
  confidence: number;
  bbox: { x1: number; y1: number; x2: number; y2: number };
}

export interface RawDiagnosis {
  id: number;
  radiograph_id: number;
  ai_diagnosis: RawAiFinding[];
  status: string;
  dentist_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ValidationState {
  confirmed?: boolean;
  rejected?: boolean;
}

export interface FindingValidation {
  [key: number]: ValidationState;
}