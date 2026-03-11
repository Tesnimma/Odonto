import { useState } from "react";
import { useGetPatientsQuery } from "../../../redux/api/patientApi";
import useDebounce from "../../../hooks/useDebounce";
import type { PatientFilters } from "../../../types/patient.types";

function usePatients() {
  const [search, setSearchRaw] = useState("");
  const [sortBy, setSortByRaw] = useState("created_at_desc");
  const [minAge, setMinAgeRaw] = useState("");
  const [maxAge, setMaxAgeRaw] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);
  const debouncedMinAge = useDebounce(minAge, 600);
  const debouncedMaxAge = useDebounce(maxAge, 600);

  const parseSortBy = (value: string) => {
    const lastUnderscore = value.lastIndexOf("_");
    return {
      sort_by: value.substring(0, lastUnderscore) as PatientFilters["sort_by"],
      sort_order: value.substring(lastUnderscore + 1) as PatientFilters["sort_order"],
    };
  };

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

  const { data, isLoading, isError, refetch } = useGetPatientsQuery(filters);

  const setSearch = (value: string) => { setSearchRaw(value); setCurrentPage(1); };
  const setSortBy = (value: string) => { setSortByRaw(value); setCurrentPage(1); };
  const setMinAge = (value: string) => { setMinAgeRaw(value); setCurrentPage(1); };
  const setMaxAge = (value: string) => { setMaxAgeRaw(value); setCurrentPage(1); };

  const clearFilters = () => {
    setSearchRaw("");
    setSortByRaw("created_at_desc");
    setMinAgeRaw("");
    setMaxAgeRaw("");
    setCurrentPage(1);
  };

  const hasActiveFilters = search !== "" || sortBy !== "created_at_desc" || minAge !== "" || maxAge !== "";

  return {
    patients: data?.data ?? [],
    loading: isLoading,
    error: isError ? "Failed to load patients." : null,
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
    lastPage: data?.last_page ?? 1,
    total: data?.total ?? 0,
    setPage: setCurrentPage,
  };
}

export default usePatients;