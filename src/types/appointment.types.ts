import type { AppointmentStatus } from "../config/enums/appointment.enums";
export interface Appointment {
  id: number;
  patientId: number;
  userId: number;
  appointmentDate: string;
  status: AppointmentStatus;
  notes: string | null;
  latestNoteStatus: AppointmentNoteStatus | null;
  createdAt: string;
  updatedAt: string;
  patient?: {
    id: number;
    fullName: string;
    phone: string;
    email: string;
  };
}

export interface AppointmentFilters {
  page?: number;
  perPage?: number;
  status?: AppointmentStatus;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
}

export interface PaginatedAppointments {
  data: Appointment[];
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
}

export interface AppointmentPayload {
  patientId: number;
  appointmentDate: string;
  status?: AppointmentStatus;
  notes?: string;
}

export interface AppointmentNoteSummary {
  chief_complaint?: string;
  clinical_examination?: string;
  diagnosis?: string;
  treatment_performed?: string;
  treatment_plan?: string;
  prescriptions?: string | string[] | null;
  follow_up?: string;
  patient_instructions?: string;
}

export type AppointmentNoteStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export interface AppointmentNote {
  id: number;
  appointment_id: number;
  status: AppointmentNoteStatus;
  summary: AppointmentNoteSummary | null;
  created_at: string;
  updated_at: string;
}
