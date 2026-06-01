import React from "react";
import { Group, InputWrapper, InputEl, Label, Suffix, ErrorText } from "./CustomInput.styles";

type Props = {
  label?: React.ReactNode;
  name: string;
  type?: string;
  value?: string | number | readonly string[];
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  disabled?: boolean;
  autoComplete?: string;
  suffix?: React.ReactNode;
  error?: string;
};

const CustomInput = React.forwardRef<HTMLInputElement, Props>(({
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
  error,
}, ref) => {
  return (
    <Group>
      {label && <Label htmlFor={name}>{label}</Label>}
      <InputWrapper $hasSuffix={!!suffix}>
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
          ref={ref}
          $hasError={!!error}
        />
        {suffix && <Suffix>{suffix}</Suffix>}
      </InputWrapper>
      <ErrorText>{error}</ErrorText>
    </Group>
  );
});

CustomInput.displayName = "CustomInput";

export default CustomInput;