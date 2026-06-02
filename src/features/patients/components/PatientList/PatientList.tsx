import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  PageWrapper,
  Toolbar,
  SearchArea,
  AddAction,
  ErrorMessage,
  LoadingTable,
  SkeletonHeader,
  SkeletonRow,
  SkeletonLine,
  TotalCount,
} from "./PatientList.styles";
import usePatients from "../../hooks/usePatients";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import PatientFilters from "../PatientFilters/PatientFilters";
import SearchBar from "../../../../components/SearchBar/SearchBar";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import Pagination from "../../../../components/Pagination/Pagination";
import Modal from "../../../../components/Modal/Modal";
import PatientForm from "../PatientForm/PatientForm";
import PatientDetail from "../PatientDetail/PatientDetail";
import PatientTable from "../PatientTable/PatientTable";
import type { Patient } from "../../../../types/patient.types";
import type { DetailTab, ModalMode } from "../../../../types/ui.types";
import { useGetPatientQuery } from "../../../../redux/api/patientApi";

function PatientListSkeleton() {
  return (
    <LoadingTable>
      <SkeletonHeader>
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonLine key={`header-${index}`} $height="14px" />
        ))}
      </SkeletonHeader>
      {Array.from({ length: 6 }).map((_, index) => (
        <SkeletonRow key={index}>
          <SkeletonLine $width="70%" $height="18px" />
          <SkeletonLine $width="80%" />
          <SkeletonLine $width="40%" />
          <SkeletonLine $width="50%" />
          <SkeletonLine $width="85%" />
          <SkeletonLine $width="60%" />
        </SkeletonRow>
      ))}
    </LoadingTable>
  );
}

function PatientList() {
  const { t } = useTranslation();
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>(
    undefined,
  );
  const [initialTab, setInitialTab] = useState<DetailTab | undefined>(undefined);
  const [searchParams, setSearchParams] = useSearchParams();
  const deepLinkPatientId = searchParams.get("patientId");
  const deepLinkTab = searchParams.get("tab") as DetailTab | null;
  const deepLinkNew = searchParams.get("new") === "true";
  const { data: deepLinkPatient } = useGetPatientQuery(
    Number(deepLinkPatientId),
    { skip: !deepLinkPatientId },
  );

  useEffect(() => {
    if (!deepLinkPatient) return;
    setSelectedPatient(deepLinkPatient);
    setInitialTab(deepLinkTab ?? "overview");
    setModalMode("view");
    setSearchParams({}, { replace: true });
  }, [deepLinkPatient, deepLinkTab, setSearchParams]);

  useEffect(() => {
    if (!deepLinkNew) return;
    setSelectedPatient(undefined);
    setModalMode("create");
    setSearchParams({}, { replace: true });
  }, [deepLinkNew, setSearchParams]);

  const {
    patients,
    loading,
    error,
    search,
    setSearch,
    total,
    lastPage,
    currentPage,
    setPage,
    sortBy,
    minAge,
    maxAge,
    hasActiveFilters,
    setSortBy,
    setMinAge,
    setMaxAge,
    clearFilters,
    refetch,
  } = usePatients();

  const openCreateModal = () => {
    setSelectedPatient(undefined);
    setModalMode("create");
  };

  const openViewModal = (patient: Patient) => {
    setSelectedPatient(patient);
    setModalMode("view");
  };

  const openEditModal = (patient: Patient) => {
    setSelectedPatient(patient);
    setModalMode("edit");
  };

  const switchToEdit = () => setModalMode("edit");

  const handleClose = () => {
    setModalMode(null);
    setSelectedPatient(undefined);
    setInitialTab(undefined);
  };

  const handleSuccess = () => {
    if (modalMode === "create") {
      clearFilters();
    } else {
      refetch();
    }
    handleClose();
  };

  const modalTitle = () => {
    if (modalMode === "create") return t("form.createTitle");
    if (modalMode === "edit") return t("form.editTitle");
    return selectedPatient?.fullName ?? "";
  };

  return (
    <PageWrapper>
      <Toolbar>
        <SearchArea>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={t("patients.searchPlaceholder")}
          />
        </SearchArea>
         {!loading && !error && patients.length > 0 && (
          <TotalCount>
            {total} {t("patients.results")}
          </TotalCount>
        )}

        <PatientFilters
          sortBy={sortBy}
          minAge={minAge}
          maxAge={maxAge}
          hasActiveFilters={hasActiveFilters}
          onSortByChange={setSortBy}
          onMinAgeChange={setMinAge}
          onMaxAgeChange={setMaxAge}
          onClearFilters={clearFilters}
        />

       

        <AddAction>
          <CustomButton size="sm" fullWidth={false} onClick={openCreateModal}>
            <Plus size={16} /> {t("patients.new")}
          </CustomButton>
        </AddAction>
      </Toolbar>

      {(() => {
        if (loading) return <PatientListSkeleton />;

        if (error) return <ErrorMessage>{error}</ErrorMessage>;

        if (patients.length === 0)
          return (
            <EmptyState
              message={
                hasActiveFilters
                  ? t("patients.noResultsWithFilters")
                  : t("patients.noPatients")
              }
              icon={""}
            />
          );

        return (
          <>
            <PatientTable
              patients={patients}
              onView={openViewModal}
              onEdit={openEditModal}
            />

            {lastPage > 1 && (
              <Pagination
                currentPage={currentPage}
                lastPage={lastPage}
                onPageChange={setPage}
              />
            )}
          </>
        );
      })()}

      <Modal
        isOpen={modalMode !== null}
        onClose={handleClose}
        title={modalTitle()}
      >
        {modalMode === "view" && selectedPatient && (
          <PatientDetail
            patient={selectedPatient}
            onEdit={switchToEdit}
            initialTab={initialTab}
          />
        )}
        {(modalMode === "edit" || modalMode === "create") && (
          <PatientForm
            patient={modalMode === "edit" ? selectedPatient : undefined}
            onSuccess={handleSuccess}
            onCancel={
              modalMode === "edit" ? () => setModalMode("view") : handleClose
            }
          />
        )}
      </Modal>
    </PageWrapper>
  );
}

export default PatientList;
