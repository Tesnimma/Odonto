import React from "react";
import * as S from "./CustomInput.styles";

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
    <S.Group hasSuffix={!!suffix}>
      {label && <S.Label htmlFor={name}>{label}</S.Label>}
      <S.InputEl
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
      {suffix && <S.Suffix>{suffix}</S.Suffix>}
    </S.Group>
  );
}