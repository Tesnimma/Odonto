import type { AppointmentStatus } from "../config/enums/appointment.enums";
export interface Appointment {
  id: number;
  patientId: number;
  userId: number;
  appointmentDate: string;
  status: AppointmentStatus;
  notes: string | null;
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
