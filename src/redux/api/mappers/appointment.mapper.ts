import type {
  Appointment,
  AppointmentFilters,
  AppointmentNoteStatus,
  AppointmentPayload,
  PaginatedAppointments,
} from "../../../types/appointment.types";

interface RawAppointmentPatient {
  id: number;
  fullName: string;
  phone: string;
  email: string;
}

export interface RawAppointment {
  id: number;
  patient_id: number;
  user_id: number;
  appointmentDate: string;
  status: Appointment["status"];
  notes: string | null;
  latest_note_status?: AppointmentNoteStatus | null;
  created_at: string;
  updated_at: string;
  patient?: RawAppointmentPatient;
}

export interface RawPaginatedAppointments {
  data: RawAppointment[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface RawAppointmentFilters {
  page?: number;
  per_page?: number;
  status?: AppointmentFilters["status"];
  date_from?: string;
  date_to?: string;
  sort_by?: string;
  sort_order?: "asc" | "desc";
  search?: string;
}

export interface RawAppointmentPayload {
  patient_id: number;
  appointmentDate: string;
  status?: AppointmentPayload["status"];
  notes?: string;
}

export function mapAppointment(raw: RawAppointment): Appointment {
  return {
    id: raw.id,
    patientId: raw.patient_id,
    userId: raw.user_id,
    appointmentDate: raw.appointmentDate,
    status: raw.status,
    notes: raw.notes,
    latestNoteStatus: raw.latest_note_status ?? null,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    patient: raw.patient,
  };
}

export function mapPaginatedAppointments(
  raw: RawPaginatedAppointments,
): PaginatedAppointments {
  return {
    data: raw.data.map(mapAppointment),
    currentPage: raw.current_page,
    lastPage: raw.last_page,
    perPage: raw.per_page,
    total: raw.total,
  };
}

export function mapAppointmentFilters(
  filters: AppointmentFilters,
): RawAppointmentFilters {
  return {
    page: filters.page,
    per_page: filters.perPage,
    status: filters.status,
    date_from: filters.dateFrom,
    date_to: filters.dateTo,
    sort_by: filters.sortBy,
    sort_order: filters.sortOrder,
    search: filters.search,
  };
}

export function mapAppointmentPayload(
  payload: AppointmentPayload,
): RawAppointmentPayload {
  return {
    patient_id: payload.patientId,
    appointmentDate: payload.appointmentDate,
    status: payload.status,
    notes: payload.notes,
  };
}
