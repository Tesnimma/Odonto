import { useState } from "react";
import { useGetAppointmentsQuery } from "../../../redux/api/appointmentApi";
import type { AppointmentStatus } from "../../../config/enums/appointment.enums";


function useAppointments() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<AppointmentStatus | undefined>(undefined);
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");

  const hasActiveFilters = !!status || !!dateFrom || !!dateTo;

  const { data, isLoading, isError, refetch } = useGetAppointmentsQuery({
    page,
    perPage: 15,
    status,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
  });

  const clearFilters = () => {
    setStatus(undefined);
    setDateFrom("");
    setDateTo("");
    setPage(1);
  };

  return {
    appointments: data?.data ?? [],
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
    hasActiveFilters,
    clearFilters,
    refetch,
  };
}

export default useAppointments;