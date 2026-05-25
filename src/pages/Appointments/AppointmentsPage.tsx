import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, List, CalendarDays } from "lucide-react";
import { useTranslation } from "react-i18next";

import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";
import CustomButton from "../../components/CustomButton/CustomButton";
import EmptyState from "../../components/EmptyState/EmptyState";
import Pagination from "../../components/Pagination/Pagination";

import AppointmentFilters from "../../features/appointments/components/AppointmentFilters/AppointmentFilters";
import AppointmentTable from "../../features/appointments/components/AppointmentTable/AppointmentTable";
import AppointmentCalendar from "../../features/appointments/components/AppointmentCalendar/AppointmentCalendar";
import AppointmentDetail from "../../features/appointments/components/AppointmentDetail/AppointmentDetail";
import AppointmentForm from "../../features/appointments/components/AppointmentForm/AppointmentForm";
import AppointmentSummary from "../../features/appointments/components/AppointmentSummary/AppointmentSummary";
import useAppointments from "../../features/appointments/hooks/useAppointments";
import {
  useDeleteAppointmentMutation,
  useLazyGetAppointmentNoteQuery,
} from "../../redux/api/appointmentApi";
import type {
  Appointment,
  AppointmentNote,
} from "../../types/appointment.types";

import type { ModalMode } from "../../types/ui.types";
import {
  LoadingTable,
  SkeletonHeader,
  SkeletonRow,
  SkeletonLine,
} from "../../features/patients/components/PatientList/PatientList.styles";
import {
  PageWrapper,
  SummaryLoading,
  SummarySpinner,
  ToggleBtn,
  TopBar,
  ViewToggle,
} from "./AppointmentsPage.styles";
import SearchBar from "../../components/SearchBar/SearchBar";

function AppointmentsPageSkeleton() {
  return (
    <LoadingTable>
      <SkeletonHeader>
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonLine key={`appointments-header-${index}`} $height="14px" />
        ))}
      </SkeletonHeader>
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonRow key={i}>
          <SkeletonLine $width="40%" $height="16px" />
          <SkeletonLine $width="60%" />
          <SkeletonLine $width="30%" />
          <SkeletonLine $width="50%" />
          <SkeletonLine $width="65%" />
          <SkeletonLine $width="45%" />
        </SkeletonRow>
      ))}
    </LoadingTable>
  );
}

function AppointmentsPage() {
  const { t } = useTranslation();
  const [view, setView] = useState<"list" | "calendar">("calendar");
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<
    Appointment | undefined
  >(undefined);
  const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null);

  const {
    appointments,
    loading,
    error,
    lastPage,
    currentPage,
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
  } = useAppointments({ perPage: view === "calendar" ? 100 : 15 });

  const [deleteAppointment, { isLoading: isDeleting }] =
    useDeleteAppointmentMutation();

  const [triggerNote] = useLazyGetAppointmentNoteQuery();
  const [summaryAppointmentId, setSummaryAppointmentId] = useState<
    number | null
  >(null);
  const [activeNote, setActiveNote] = useState<AppointmentNote | null>(null);
  const isLoadingNote =
    summaryAppointmentId !== null && activeNote === null;
  const busyNoteId = isLoadingNote ? summaryAppointmentId : null;

  const [searchParams, setSearchParams] = useSearchParams();
  const deepLinkNew = searchParams.get("new") === "true";
  const deepLinkSummaryFor = searchParams.get("summaryFor");

  useEffect(() => {
    if (!deepLinkNew) return;
    setSelectedAppointment(undefined);
    setModalMode("create");
    setSearchParams({}, { replace: true });
  }, [deepLinkNew, setSearchParams]);

  const openSummary = async (appointmentId: number) => {
    if (isLoadingNote) return;
    setSummaryAppointmentId(appointmentId);
    setActiveNote(null);
    const start = Date.now();
    const MIN_LOADING_MS = 600;
    try {
      const note = await triggerNote(appointmentId).unwrap();
      const elapsed = Date.now() - start;
      if (elapsed < MIN_LOADING_MS) {
        await new Promise((resolve) =>
          setTimeout(resolve, MIN_LOADING_MS - elapsed),
        );
      }
      setActiveNote(note);
    } catch {
      setSummaryAppointmentId(null);
    }
  };

  const closeSummary = () => {
    setSummaryAppointmentId(null);
    setActiveNote(null);
  };

  useEffect(() => {
    if (!deepLinkSummaryFor) return;
    const id = Number(deepLinkSummaryFor);
    if (Number.isFinite(id)) {
      setView("list");
      void openSummary(id);
    }
    setSearchParams({}, { replace: true });
  }, [deepLinkSummaryFor]);

  const openCreateModal = () => {
    setSelectedAppointment(undefined);
    setModalMode("create");
  };

  const openViewModal = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setModalMode("view");
  };

  const openEditModal = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setModalMode("edit");
  };

  const switchToEdit = () => setModalMode("edit");

  const handleClose = () => {
    setModalMode(null);
    setSelectedAppointment(undefined);
  };

  const handleSuccess = () => {
    if (modalMode === "create") {
      setPage(1);
    } else {
      refetch();
    }
    handleClose();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    await deleteAppointment(deleteTarget.id).unwrap();
    setDeleteTarget(null);
    refetch();
  };

  const modalTitle = () => {
    if (modalMode === "create") return t("appointments.form.createTitle");
    if (modalMode === "edit") return t("appointments.form.editTitle");
    return selectedAppointment?.patient?.fullName ?? "";
  };

  const renderContent = () => {
    if (loading) return <AppointmentsPageSkeleton />;
    if (error)
      return <EmptyState icon="" message={t("appointments.errorLoading")} />;
    if (appointments.length === 0)
      return (
        <EmptyState
          icon=""
          message={
            hasActiveFilters
              ? t("appointments.noResultsWithFilters")
              : t("appointments.noAppointments")
          }
        />
      );

    if (view === "calendar")
      return (
        <AppointmentCalendar
          appointments={appointments}
          onSelectAppointment={openViewModal}
        />
      );

    return (
      <>
        <AppointmentTable
          appointments={appointments}
          onView={openViewModal}
          onEdit={openEditModal}
          onDelete={(a) => setDeleteTarget(a)}
          onOpenSummary={(a) => openSummary(a.id)}
          busyNoteId={busyNoteId}
        />
        <Pagination
          currentPage={currentPage}
          lastPage={lastPage}
          onPageChange={setPage}
        />
      </>
    );
  };

  return (
    <PageWrapper>
      <PageHeader
        title={t("appointments.title")}
        subtitle={t("appointments.subtitle")}
        action={
          <CustomButton fullWidth={false} onClick={openCreateModal}>
            <Plus size={16} /> {t("appointments.addNew")}
          </CustomButton>
        }
      />

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder={t("appointments.searchPlaceholder")}
      />

      <TopBar>
        <AppointmentFilters
          status={status}
          dateFrom={dateFrom}
          dateTo={dateTo}
          hasActiveFilters={hasActiveFilters}
          onStatusChange={setStatus}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          onClearFilters={clearFilters}
        />
        <ViewToggle>
          <ToggleBtn $active={view === "list"} onClick={() => setView("list")}>
            <List size={15} /> {t("appointments.viewList")}
          </ToggleBtn>
          <ToggleBtn
            $active={view === "calendar"}
            onClick={() => setView("calendar")}
          >
            <CalendarDays size={15} /> {t("appointments.viewCalendar")}
          </ToggleBtn>
        </ViewToggle>
      </TopBar>

      {renderContent()}

      <Modal
        isOpen={modalMode !== null}
        onClose={handleClose}
        title={modalTitle()}
      >
        {modalMode === "view" && selectedAppointment && (
          <AppointmentDetail
            appointment={selectedAppointment}
            onEdit={switchToEdit}
          />
        )}
        {(modalMode === "edit" || modalMode === "create") && (
          <AppointmentForm
            appointment={modalMode === "edit" ? selectedAppointment : undefined}
            onSuccess={handleSuccess}
            onCancel={
              modalMode === "edit" ? () => setModalMode("view") : handleClose
            }
          />
        )}
      </Modal>

      <Modal
        isOpen={summaryAppointmentId !== null}
        title={t("appointments.summary.title")}
        onClose={closeSummary}
      >
        {isLoadingNote ? (
          <SummaryLoading>
            <SummarySpinner size={18} />
            <span>{t("appointments.summary.loading")}</span>
          </SummaryLoading>
        ) : (
          activeNote && <AppointmentSummary summary={activeNote.summary} />
        )}
      </Modal>

      {/* Delete confirm modal */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        title={t("appointments.deleteTitle")}
        message={t("appointments.deleteMessage")}
        confirmText={t("appointments.deleteConfirm")}
        cancelText={t("appointments.deleteCancel")}
        loading={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </PageWrapper>
  );
}

export default AppointmentsPage;
