import api from "../../api/axios";
import { ENDPOINTS } from "../../config/constants/endpoints";
import type {
  PaginatedPatients,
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
};
