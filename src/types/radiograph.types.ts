import type { RadiographImageType, RadiographStatus } from "../config/enums/radiograph.enum";

export interface Radiograph {
  id: number;
  patient_id: number;
  user_id: number;
  imagePath: string;
  imageUrl: string;
  imageType: RadiographImageType;
  status: RadiographStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  patient?: {
    id: number;
    fullName: string;
  };
}

export interface RadiographFilters {
  patient_id?: number;
  per_page?: number;
  page?: number;
}

export interface PaginatedRadiographs {
  data: Radiograph[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface RadiographPayload {
  patient_id: number;
  image: File;
  imageType: RadiographImageType;
  notes?: string;
}