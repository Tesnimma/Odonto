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
  } = usePatients();

  return (
    <PageWrapper>
      {/* Header */}
      <PageHeader
        title={t("patients.title")}
        subtitle={t("patients.subtitle")}
        action={
          <CustomButton fullWidth={false} onClick={() => {}}>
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

      {/* Total count */}
      {!loading && !error && (
        <TotalCount>
          {total} {t("patients.results")}
        </TotalCount>
      )}

      {/* Error */}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      {/* Loading skeleton */}
      {loading && <PatientListSkeleton />}

      {/* Empty state */}
      {!loading && !error && patients.length === 0 && (
        <EmptyState
          message={
            hasActiveFilters
              ? t("patients.noResultsWithFilters")
              : t("patients.noPatients")
          }
          icon={""}
        />
      )}

      {/* Patient cards */}
      {!loading && !error && patients.length > 0 && (
        <PatientsGrid>
          {patients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onClick={() => {}}
            />
          ))}
        </PatientsGrid>
      )}

      {/* Pagination */}
      {!loading && lastPage > 1 && (
        <Pagination
          currentPage={currentPage}
          lastPage={lastPage}
          onPageChange={setPage}
        />
      )}
    </PageWrapper>
  );
}

export default PatientList;
