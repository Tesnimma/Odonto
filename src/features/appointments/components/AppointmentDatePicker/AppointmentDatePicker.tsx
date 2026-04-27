import { useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import { format, parse, isValid, isBefore, startOfDay } from "date-fns";
import { Calendar } from "lucide-react";
import "react-day-picker/style.css";
import {
  Wrapper,
  Label,
  Trigger,
  Popover,
  ErrorText,
} from "./AppointmentDatePicker.styles";
import { t } from "i18next";
import i18n from "../../../../i18n";
import { fr, enUS } from "date-fns/locale";

interface AppointmentDatePickerProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
  onBlur?: () => void;
  error?: string;
  name?: string;
  isDateDisabled: (dateStr: string) => boolean;
}

function AppointmentDatePicker({
  label,
  value,
  onChange,
  onBlur,
  error,
  name,
  isDateDisabled,
}: AppointmentDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const parsed = value ? parse(value, "yyyy-MM-dd", new Date()) : undefined;
  const selected = parsed && isValid(parsed) ? parsed : undefined;
  const locale = i18n.language.startsWith("fr") ? fr : enUS;


  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onBlur]);

  const handleSelect = (date: Date | undefined) => {
    if (!date) return;
    onChange(format(date, "yyyy-MM-dd"));
    setIsOpen(false);
  };

  const isDisabled = (date: Date) => {
    if (isBefore(date, startOfDay(new Date()))) return true;
    return isDateDisabled(format(date, "yyyy-MM-dd"));
  };

  return (
    <Wrapper ref={wrapperRef}>
      <Label>{label}</Label>
      <Trigger
        type="button"
        $hasError={!!error}
        $hasValue={!!value}
        name={name}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Calendar size={16} />
        {selected
          ? format(selected, "MMM dd, yyyy")
          : t("appointments.form.selectDate")}
      </Trigger>

      {isOpen && (
        <Popover>
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={handleSelect}
            disabled={isDisabled}
            defaultMonth={selected ?? new Date()}
            locale={locale}
          />
        </Popover>
      )}

      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
}

export default AppointmentDatePicker;
