import { useState, useEffect, useCallback } from "react";
import { patientService } from "../../../utils/services/patient.service";
import useDebounce from "../../../hooks/useDebounce";
import type { Patient, PatientFilters } from "../../../types/patient.types";

interface UsePatientsReturn {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  search: string;
  sortBy: string;
  minAge: string;
  maxAge: string;
  hasActiveFilters: boolean;
  setSearch: (value: string) => void;
  setSortBy: (value: string) => void;
  setMinAge: (value: string) => void;
  setMaxAge: (value: string) => void;
  clearFilters: () => void;
  refetch: () => void;
  currentPage: number;
  lastPage: number;
  total: number;
  setPage: (page: number) => void;
}

function usePatients(): UsePatientsReturn {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchTrigger, setFetchTrigger] = useState(0);

  const [search, setSearchRaw] = useState("");
  const [sortBy, setSortByRaw] = useState("created_at_desc");
  const [minAge, setMinAgeRaw] = useState("");
  const [maxAge, setMaxAgeRaw] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);

  const debouncedSearch = useDebounce(search, 400);
  const debouncedMinAge = useDebounce(minAge, 600);
  const debouncedMaxAge = useDebounce(maxAge, 600);

  // Reset to page 1 on every filter change
  const setSearch = (value: string) => {
    setSearchRaw(value);
    setCurrentPage(1);
  };
  const setSortBy = (value: string) => {
    setSortByRaw(value);
    setCurrentPage(1);
  };
  const setMinAge = (value: string) => {
    setMinAgeRaw(value);
    setCurrentPage(1);
  };
  const setMaxAge = (value: string) => {
    setMaxAgeRaw(value);
    setCurrentPage(1);
  };
  const refetch = useCallback(() => setFetchTrigger((n) => n + 1), []);

  const clearFilters = () => {
    setSearchRaw("");
    setSortByRaw("created_at_desc");
    setMinAgeRaw("");
    setMaxAgeRaw("");
    setCurrentPage(1);
  };

  const parseSortBy = (value: string) => {
    const lastUnderscore = value.lastIndexOf("_");
    return {
      sort_by: value.substring(0, lastUnderscore) as PatientFilters["sort_by"],
      sort_order: value.substring(
        lastUnderscore + 1,
      ) as PatientFilters["sort_order"],
    };
  };

  const hasActiveFilters =
    search !== "" ||
    sortBy !== "created_at_desc" ||
    minAge !== "" ||
    maxAge !== "";

  useEffect(() => {
    const fetchPatients = async () => {
      setLoading(true);
      setError(null);

      try {
        const { sort_by, sort_order } = parseSortBy(sortBy);

        const filters: PatientFilters = {
          search: debouncedSearch || undefined,
          min_age: debouncedMinAge ? Number(debouncedMinAge) : undefined,
          max_age: debouncedMaxAge ? Number(debouncedMaxAge) : undefined,
          sort_by,
          sort_order,
          page: currentPage,
          per_page: 12,
        };

        const response = await patientService.getPatients(filters);
        setPatients(response.data);
        setCurrentPage(response.current_page);
        setLastPage(response.last_page);
        setTotal(response.total);
      } catch (err: any) {
        setError(err.response?.data?.message ?? "Failed to load patients");
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, [
    debouncedSearch,
    sortBy,
    debouncedMinAge,
    debouncedMaxAge,
    currentPage,
    fetchTrigger,
  ]);

  return {
    patients,
    loading,
    error,
    search,
    sortBy,
    minAge,
    maxAge,
    hasActiveFilters,
    setSearch,
    setSortBy,
    setMinAge,
    setMaxAge,
    clearFilters,
    refetch,
    currentPage,
    lastPage,
    total,
    setPage: setCurrentPage,
  };
}

export default usePatients;
