import type { RadiographImageType, RadiographStatus } from "../config/enums/radiograph.enum";

export interface Radiograph {
  id: number;
  patientId: number;
  userId: number;
  imagePath: string;
  imageUrl: string;
  imageWidth: number | null;
  imageHeight: number | null;
  imageType: RadiographImageType;
  status: RadiographStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  patient?: {
    id: number;
    fullName: string;
  };
  diagnosisId: number | null;
}

export interface RadiographFilters {
  patientId?: number;
  perPage?: number;
  page?: number;
}

export interface PaginatedRadiographs {
  data: Radiograph[];
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
}

export interface RadiographPayload {
  patientId: number;
  image: File;
  imageType: RadiographImageType;
  notes?: string;
}