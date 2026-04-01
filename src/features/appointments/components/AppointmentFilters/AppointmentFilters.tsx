import { useTranslation } from "react-i18next";
import FilterSelect from "../../../../components/FilterSelect/FilterSelect";
import CustomButton from "../../../../components/CustomButton/CustomButton";

import { Wrapper, DateInput, DateLabel } from "./AppointmentFilters.styles";
import { APPOINTMENT_STATUSES, type AppointmentStatus } from "../../../../config/enums/appointment.enums";

interface AppointmentFiltersProps {
  status: AppointmentStatus | undefined;
  dateFrom: string;
  dateTo: string;
  hasActiveFilters: boolean;
  onStatusChange: (value: AppointmentStatus | undefined) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClearFilters: () => void;
}

function AppointmentFilters({
  status,
  dateFrom,
  dateTo,
  hasActiveFilters,
  onStatusChange,
  onDateFromChange,
  onDateToChange,
  onClearFilters,
}: AppointmentFiltersProps) {
  const { t } = useTranslation();

  const statusOptions = [
    { label: t("appointments.filters.allStatuses"), value: "" },
    ...APPOINTMENT_STATUSES.map((s) => ({
      label: t(`appointments.status.${s}`),
      value: s,
    })),
  ];

  return (
    <Wrapper>
      <FilterSelect
        value={status ?? ""}
        onChange={(val) =>
          onStatusChange((val as AppointmentStatus) || undefined)
        }
        options={statusOptions}
      />

      <DateLabel>
        {t("appointments.filters.from")}
        <DateInput
          type="date"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
        />
      </DateLabel>

      <DateLabel>
        {t("appointments.filters.to")}
        <DateInput
          type="date"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
        />
      </DateLabel>

      {hasActiveFilters && (
        <CustomButton
          variant="outline"
          size="sm"
          fullWidth={false}
          onClick={onClearFilters}
        >
          {t("appointments.filters.clear")}
        </CustomButton>
      )}
    </Wrapper>
  );
}

export default AppointmentFilters;