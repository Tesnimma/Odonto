export interface DashboardStats {
  total_patients: number;
  patients_growth_percentage: number;
  appointments_this_month: number;
  appointments_growth_percentage: number;
  avg_diagnosis_accuracy: number;
  pending_validations: number;
}

export interface DiagnosisByType {
  type: string;
  count: number;
}

export interface PatientsByAge {
  range: string;
  count: number;
}

export interface AppointmentThisWeek {
  day: string;
  count: number;
}

export interface TodayAppointment {
  id: number;
  patient_name: string;
  time: string;
  status: string;
}

export interface LatestPendingDiagnosis {
  id: number;
  patient_id: number;
  patient_name: string;
  created_at: string;
  avg_confidence: number | null;
}

export interface DashboardResponse extends DashboardStats {
  diagnoses_by_type: DiagnosisByType[];
  patients_by_age: PatientsByAge[];
  appointments_this_week: AppointmentThisWeek[];
  today_appointments: TodayAppointment[];
  latest_pending_diagnoses: LatestPendingDiagnosis[];
}
