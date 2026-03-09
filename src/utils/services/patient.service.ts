import api from "../../api/axios";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type { PatientFormData } from "../../features/patients/schemas/patient.schema";
import type {
  PaginatedPatients,
  Patient,
  PatientFilters,
} from "../../types/patient.types";

export const patientService = {
  getPatients: async (
    filters: PatientFilters = {},
  ): Promise<PaginatedPatients> => {
    const { data } = await api.get(ENDPOINTS.PATIENTS.LIST, {
      params: filters,
    });
    return data.data;
  },
  createPatient: async (payload: PatientFormData): Promise<Patient> => {
    const { data } = await api.post(ENDPOINTS.PATIENTS.CREATE, payload);
    return data.data;
  },

  updatePatient: async (id: number, payload: PatientFormData): Promise<Patient> => {
    const { data } = await api.put(ENDPOINTS.PATIENTS.UPDATE(id), payload);
    return data.data;
  },
};
