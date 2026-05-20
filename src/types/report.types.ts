export interface ReportDetection {
  class_name: string;
  confidence: number;
  count: number;
}

export interface ReportPatient {
  name: string;
  dob?: string;
  id?: string;
}

export interface ReportDentist {
  name: string;
}

export interface ReportData {
  report_id: number;
  report_text: string;
  generated_at: string;
  model_used: string;
  radiograph_ids: number[];
  patient: ReportPatient;
  dentist: ReportDentist;
  detections: ReportDetection[];
}

export interface RawReport {
  id: number;
  report_text: string;
  generated_at: string;
  model_used: string;
  detections?: ReportDetection[];
  radiographs?: { id: number }[];
}

export interface GenerateReportPayload {
  radiograph_ids: number[];
  language?: string;
  detections?: ReportDetection[];
}

export interface UpdateReportPayload {
  report_id: number;
  report_text: string;
}
