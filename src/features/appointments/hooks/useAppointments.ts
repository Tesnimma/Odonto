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
    per_page: 15,
    status,
    date_from: dateFrom || undefined,
    date_to: dateTo || undefined,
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
    currentPage: data?.current_page ?? 1,
    lastPage: data?.last_page ?? 1,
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