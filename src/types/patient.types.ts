export interface Patient {
  id: number;
  user_id: number;
  email: string;
  address: string;
  fullName: string;
  dateOfBirth: string;
  phone: string;
  bloodType: string | null;
  medicalHistory: {
    smoker: boolean;
    pregnant: boolean;
    allergies: string[];
    medications: string[];
    chronicDiseases: string[];
  };
  hasReport: boolean;
  created_at: string;
  updated_at: string;
}

export interface PatientFilters {
  search?: string;
  min_age?: number;
  max_age?: number;
  phone?: string;
  sort_by?: "fullName" | "created_at";
  sort_order?: "asc" | "desc";
  per_page?: number;
  page?: number;
}

export interface PaginatedPatients {
  data: Patient[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}
