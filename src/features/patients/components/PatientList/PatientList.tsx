import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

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
import { useState } from "react";
import type { Patient } from "../../../../types/patient.types";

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
  const [modalOpen, setModalOpen] = useState(false);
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
    setModalOpen(true);
  };

  const openEditModal = (patient: Patient) => {
    setSelectedPatient(patient);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSelectedPatient(undefined);
  };

  const handleSuccess = () => {
    handleClose();
    refetch();
  };

  return (
    <PageWrapper>
      {/* Header */}
      <PageHeader
        title={t("patients.title")}
        subtitle={t("patients.subtitle")}
        action={
          <CustomButton fullWidth={false} onClick={openCreateModal}>
            <Plus size={16} /> {t("patients.addNew")}
          </CustomButton>
        }
      />

      {/* Search */}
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
                  onClick={() => openEditModal(patient)}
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
        isOpen={modalOpen}
        onClose={handleClose}
        title={
          selectedPatient
            ? t("form.editTitle")
            : t("form.createTitle")
        }
      >
        <PatientForm
          patient={selectedPatient}
          onSuccess={handleSuccess}
          onCancel={handleClose}
        />
      </Modal>
    </PageWrapper>
  );
}

export default PatientList;