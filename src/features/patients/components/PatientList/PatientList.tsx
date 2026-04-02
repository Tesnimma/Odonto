import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

import {
  PageWrapper,
  PatientsGrid,
  ErrorMessage,
  LoadingGrid,
  SkeletonCard,
  SkeletonLine,
  TotalCount,
} from "./PatientList.styles";
import usePatients from "../../hooks/usePatients";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import PatientCard from "../PatientCard/PatientCard";
import PatientFilters from "../PatientFilters/PatientFilters";
import SearchBar from "../../../../components/SearchBar/SearchBar";
import PageHeader from "../../../../components/PageHeader/PageHeader";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import Pagination from "../../../../components/Pagination/Pagination";
import Modal from "../../../../components/Modal/Modal";
import PatientForm from "../PatientForm/PatientForm";
import PatientDetail from "../PatientDetail/PatientDetail";
import type { Patient } from "../../../../types/patient.types";
import type { ModalMode } from "../../../../types/ui.types";

function PatientListSkeleton() {
  return (
    <LoadingGrid>
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i}>
          <SkeletonLine $width="60%" $height="18px" />
          <SkeletonLine $width="80%" />
          <SkeletonLine $width="50%" />
          <SkeletonLine $width="70%" />
          <SkeletonLine $width="100%" $height="1px" />
          <SkeletonLine $width="40%" />
          <SkeletonLine $width="40%" />
        </SkeletonCard>
      ))}
    </LoadingGrid>
  );
}

function PatientList() {
  const { t } = useTranslation();
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>(
    undefined,
  );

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

  const switchToEdit = () => setModalMode("edit");

  const handleClose = () => {
    setModalMode(null);
    setSelectedPatient(undefined);
  };

  const handleSuccess = () => {
    handleClose();
    refetch();
  };

  const modalTitle = () => {
    if (modalMode === "create") return t("form.createTitle");
    if (modalMode === "edit") return t("form.editTitle");
    return selectedPatient?.fullName ?? "";
  };

  return (
    <PageWrapper>
      <PageHeader
        title={t("patients.title")}
        subtitle={t("patients.subtitle")}
        action={
          <CustomButton fullWidth={false} onClick={openCreateModal}>
            <Plus size={16} /> {t("patients.addNew")}
          </CustomButton>
        }
      />

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder={t("patients.searchPlaceholder")}
      />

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
            <TotalCount>
              {total} {t("patients.results")}
            </TotalCount>

            <PatientsGrid>
              {patients.map((patient) => (
                <PatientCard
                  key={patient.id}
                  patient={patient}
                  onClick={() => openViewModal(patient)}
                />
              ))}
            </PatientsGrid>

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
            onClose={handleClose}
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
