import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useGetPatientsQuery } from "../../../../redux/api/patientApi";
import useDebounce from "../../../../hooks/useDebounce";
import {
  ClearButton,
  Dropdown,
  DropdownItem,
  DropdownMeta,
  EmptyText,
  ErrorText,
  InputWrapper,
  Label,
  SelectedPatient,
  Wrapper,
} from "./PatientSearchInput.styles";

interface PatientSearchInputProps {
  label: string;
  value: number | null;
  onChange: (patientId: number | null) => void;
  error?: string;
  placeholder?: string;
  defaultName?: string;
}

function PatientSearchInput({
  label,
  value,
  onChange,
  error,
  placeholder,
  defaultName,
}: PatientSearchInputProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedName, setSelectedName] = useState<string | null>(
    defaultName ?? null,
  );
  const debouncedQuery = useDebounce(query, 400);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { data, isFetching } = useGetPatientsQuery(
    { search: debouncedQuery, per_page: 8 },
    { skip: !isOpen || debouncedQuery.length < 1 },
  );

  const patients = data?.data ?? [];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (id: number, name: string) => {
    onChange(id);
    setSelectedName(name);
    setQuery("");
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange(null);
    setSelectedName(null);
    setQuery("");
  };

  return (
    <Wrapper ref={wrapperRef}>
      <Label>{label}</Label>

      {value && selectedName ? (
        <SelectedPatient>
          {selectedName}
          <ClearButton
            type="button"
            onClick={handleClear}
            aria-label="Clear patient"
          >
            <X size={16} />
          </ClearButton>
        </SelectedPatient>
      ) : (
        <InputWrapper $hasError={!!error}>
          <Search />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder ?? t("appointments.form.searchPatient")}
          />
        </InputWrapper>
      )}

      {isOpen && !value && (
        <Dropdown>
          {(() => {
            if (isFetching)
              return <EmptyText>{t("appointments.form.searching")}</EmptyText>;
            if (patients.length === 0)
              return <EmptyText>{t("appointments.form.noPatients")}</EmptyText>;
            return patients.map((patient) => (
              <DropdownItem
                key={patient.id}
                onMouseDown={() => handleSelect(patient.id, patient.fullName)}
              >
                {patient.fullName}
                <DropdownMeta>{patient.phone}</DropdownMeta>
              </DropdownItem>
            ));
          })()}
        </Dropdown>
      )}

      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
}

export default PatientSearchInput;
