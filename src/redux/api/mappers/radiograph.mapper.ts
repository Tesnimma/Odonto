import type { RawDiagnosis } from "../../../types/diagnosis.types";
import type {
  PaginatedRadiographs,
  Radiograph,
  RadiographFilters,
} from "../../../types/radiograph.types";

interface RawRadiographPatient {
  id: number;
  fullName: string;
}

export interface RawRadiograph {
  id: number;
  patient_id: number;
  user_id: number;
  imagePath: string;
  imageUrl: string;
  imageWidth: number | null;
  imageHeight: number | null;
  imageType: Radiograph["imageType"];
  status: Radiograph["status"];
  notes: string | null;
  created_at: string;
  updated_at: string;
  patient?: RawRadiographPatient;
  diagnosis?: RawDiagnosis | null;
}

export interface RawPaginatedRadiographs {
  data: RawRadiograph[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface RawRadiographFilters {
  patient_id?: number;
  per_page?: number;
  page?: number;
}

export function mapRadiograph(raw: RawRadiograph): Radiograph {
  return {
    id: raw.id,
    patientId: raw.patient_id,
    userId: raw.user_id,
    imagePath: raw.imagePath,
    imageUrl: raw.imageUrl,
    imageWidth: raw.imageWidth ?? null,
    imageHeight: raw.imageHeight ?? null,
    imageType: raw.imageType,
    status: raw.status,
    notes: raw.notes,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    patient: raw.patient,
    diagnosisId: raw.diagnosis?.id ?? null, 
  };
}

export function mapPaginatedRadiographs(
  raw: RawPaginatedRadiographs,
): PaginatedRadiographs {
  return {
    data: raw.data.map(mapRadiograph),
    currentPage: raw.current_page,
    lastPage: raw.last_page,
    perPage: raw.per_page,
    total: raw.total,
  };
}

export function mapRadiographFilters(
  filters: RadiographFilters,
): RawRadiographFilters {
  return {
    patient_id: filters.patientId,
    per_page: filters.perPage,
    page: filters.page,
  };
}
