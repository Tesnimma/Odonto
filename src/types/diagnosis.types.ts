export type SeverityLevel = "urgent" | "moderate" | "watch";
export type DiagnosisFindingKey =
  | "deepCaries"
  | "periapicalLesion"
  | "boneResorption"
  | "supragingivalCalculus";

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
  name?: string;
  tooth?: string;
  description?: string;
}

export type DiagnosisStatus = "processing" | "done";

export interface ValidationState {
  confirmed?: boolean;
  rejected?: boolean;
}

export interface FindingValidation {
  [key: number]: ValidationState;
}
