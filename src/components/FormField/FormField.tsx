import { forwardRef, type SelectHTMLAttributes, type InputHTMLAttributes } from "react";

import { Select } from "./FormField.styles";
import CustomInput from "../CustomInput/CustomInput";
import { ErrorText, Group, Label } from "../CustomInput/CustomInput.styles";

interface BaseProps {
  label: string;
  error?: string;
}

type InputProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: "input";
  };

type SelectProps = BaseProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    as: "select";
    children: React.ReactNode;
  };

type FormFieldProps = InputProps | SelectProps;

const FormField = forwardRef<HTMLInputElement | HTMLSelectElement, FormFieldProps>(
  ({ label, error, as = "input", ...rest }, ref) => {
    if (as === "select") {
      const { children, ...selectRest } = rest as SelectProps;
      return (
        <Group>
          <Label htmlFor={(selectRest as any).id}>{label}</Label>
          <Select
            ref={ref as React.Ref<HTMLSelectElement>}
            $hasError={!!error}
            {...(selectRest as SelectHTMLAttributes<HTMLSelectElement>)}
          >
            {children}
          </Select>
          {error && <ErrorText>{error}</ErrorText>}
        </Group>
      );
    }

    return (
      <CustomInput
        ref={ref as React.Ref<HTMLInputElement>}
        label={label}
        error={error}
        name={(rest as InputHTMLAttributes<HTMLInputElement>).name ?? ""}
        {...(rest as InputHTMLAttributes<HTMLInputElement>)}
      />
    );
  }
);

FormField.displayName = "FormField";

export default FormField;