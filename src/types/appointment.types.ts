import type { AppointmentStatus } from "../config/enums/appointment.enums";
export interface Appointment {
  id: number;
  patient_id: number;
  user_id: number;
  appointmentDate: string;
  status: AppointmentStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  patient?: {
    id: number;
    fullName: string;
    phone: string;
    email: string;
  };
}

export interface AppointmentFilters {
  page?: number;
  per_page?: number;
  status?: AppointmentStatus;
  date_from?: string;
  date_to?: string;
  sort_by?: string;
  sort_order?: "asc" | "desc";
}

export interface PaginatedAppointments {
  data: Appointment[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface AppointmentPayload {
  patient_id: number;
  appointmentDate: string;
  status: string;
  notes?: string;
}