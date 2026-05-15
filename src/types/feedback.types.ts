import type { DiagnosisFindingKey } from "./diagnosis.types";

export type AnnotationType = "approved" | "rejected" | "manual";

export interface FeedbackAnnotation {
  tempId: string;
  type: AnnotationType;
  findingId?: number;
  bbox: { x: number; y: number; width: number; height: number };
  className: string;
  toothNumber?: number;
}

export interface DiagnosisFeedbackPayload {
  diagnosisId: number;
  annotations: FeedbackAnnotation[];
}

export const FINDING_CLASSES = [
  "Caries",
  "Crown",
  "Filling",
  "Implant",
  "Missing teeth",
  "Periapical lesion",
  "Root Canal Treatment",
  "Root Piece",
  "Impacted tooth",
] as const;

export type FindingClass = (typeof FINDING_CLASSES)[number];

export const FINDING_KEY_TO_CLASS: Record<DiagnosisFindingKey, FindingClass> = {
  Caries: "Caries",
  Crown: "Crown",
  Filling: "Filling",
  Implant: "Implant",
  MissingTeeth: "Missing teeth",
  PeriapicalLesion: "Periapical lesion",
  RootCanalTreatment: "Root Canal Treatment",
  RootPiece: "Root Piece",
  ImpactedTooth: "Impacted tooth",
};
