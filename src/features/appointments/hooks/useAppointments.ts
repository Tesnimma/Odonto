import { useMemo, useState } from "react";
import { useGetAppointmentsQuery } from "../../../redux/api/appointmentApi";
import type { AppointmentStatus } from "../../../config/enums/appointment.enums";
import useDebounce from "../../../hooks/useDebounce";


interface UseAppointmentsOptions {
  perPage?: number;
}

function useAppointments({ perPage = 15 }: UseAppointmentsOptions = {}) {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<AppointmentStatus | undefined>(undefined);
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);

  const hasActiveFilters = !!status || !!dateFrom || !!dateTo || !!search;

  const { data, isLoading, isError, refetch } = useGetAppointmentsQuery({
    page,
    perPage,
    status,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
    search: debouncedSearch || undefined,
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const clearFilters = () => {
    setStatus(undefined);
    setDateFrom("");
    setDateTo("");
    setSearch("");
    setPage(1);
  };

  const sortedAppointments = useMemo(
    () => [...(data?.data ?? [])].sort((a, b) => b.id - a.id),
    [data?.data],
  );

  return {
    appointments: sortedAppointments,
    loading: isLoading,
    error: isError,
    total: data?.total ?? 0,
    currentPage: data?.currentPage ?? 1,
    lastPage: data?.lastPage ?? 1,
    setPage,
    status,
    setStatus,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    search,
    setSearch,
    hasActiveFilters,
    clearFilters,
    refetch,
  };
}

export default useAppointments;