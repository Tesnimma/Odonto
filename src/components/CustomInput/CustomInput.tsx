import React from "react";
import { Group, InputEl, Label, Suffix } from "./CustomInput.styles";

type Props = {
  label?: React.ReactNode;
  name: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  disabled?: boolean;
  autoComplete?: string;
  suffix?: React.ReactNode;
};

export default function CustomInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  minLength,
  maxLength,
  disabled,
  autoComplete,
  suffix,
}: Props) {
  return (
    <Group $hasSuffix={!!suffix}>
      {label && <Label htmlFor={name}>{label}</Label>}
      <InputEl
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        disabled={disabled}
        autoComplete={autoComplete}
      />
      {suffix && <Suffix>{suffix}</Suffix>}
    </Group>
  );
}