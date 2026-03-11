import { useTranslation } from "react-i18next";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import {
  FiltersWrapper,
  AgeRangeWrapper,
  AgeInput,
  AgeSeparator,
} from "./PatientFilters.styles";
import FilterSelect from "../../../../components/FilterSelect/FilterSelect";

interface PatientFiltersProps {
  sortBy: string;
  minAge: string;
  maxAge: string;
  hasActiveFilters: boolean;
  onSortByChange: (value: string) => void;
  onMinAgeChange: (value: string) => void;
  onMaxAgeChange: (value: string) => void;
  onClearFilters: () => void;
}

function PatientFilters({
  sortBy,
  minAge,
  maxAge,
  hasActiveFilters,
  onSortByChange,
  onMinAgeChange,
  onMaxAgeChange,
  onClearFilters,
}: PatientFiltersProps) {
  const { t } = useTranslation();
  const sortOptions = [
    { value: "created_at_desc", label: t("filters.newest") },
    { value: "created_at_asc", label: t("filters.oldest") },
    { value: "fullName_asc", label: t("filters.nameAZ") },
    { value: "fullName_desc", label: t("filters.nameZA") },
  ];

  return (
    <FiltersWrapper>
      {/* Sort By */}
      <FilterSelect
        value={sortBy}
        onChange={onSortByChange}
        options={sortOptions}
      />

      {/* Age Range */}
      <AgeRangeWrapper>
        <AgeInput
          type="number"
          placeholder={t("filters.minAge")}
          value={minAge}
          onChange={(e) => onMinAgeChange(e.target.value)}
          min={0}
          max={120}
        />
        <AgeSeparator>—</AgeSeparator>
        <AgeInput
          type="number"
          placeholder={t("filters.maxAge")}
          value={maxAge}
          onChange={(e) => onMaxAgeChange(e.target.value)}
          min={0}
          max={120}
        />
      </AgeRangeWrapper>

      {hasActiveFilters && (
        <CustomButton
          variant="outline"
          size="sm"
          fullWidth={false}
          onClick={onClearFilters}
        >
          {t("filters.clear")}
        </CustomButton>
      )}
    </FiltersWrapper>
  );
}

export default PatientFilters;
