import type { Finding, DiagnosisStatus } from "../../types/diagnosis.types";

export const mockFindings: Finding[] = [
  {
    id: 1,
    findingKey: "deepCaries",
    severity: "urgent",
    confidence: 0.94,
    bbox: { x: 108, y: 92, width: 32, height: 42 },
  },
  {
    id: 2,
    findingKey: "periapicalLesion",
    severity: "urgent",
    confidence: 0.88,
    bbox: { x: 86, y: 154, width: 38, height: 42 },
  },
  {
    id: 3,
    findingKey: "boneResorption",
    severity: "moderate",
    confidence: 0.79,
    bbox: { x: 338, y: 92, width: 40, height: 50 },
  },
  {
    id: 4,
    findingKey: "supragingivalCalculus",
    severity: "watch",
    confidence: 0.97,
    bbox: { x: 218, y: 155, width: 56, height: 40 },
  },
];

export const mockDiagnosisStatus: DiagnosisStatus = "done";
export const mockDiagnosisDate = "2026-04-21";

// TODO: replace with GET /api/patients/:id/diagnosis
