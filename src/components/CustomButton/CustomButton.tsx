import React from "react";
import { Button, ButtonContent, LoadingSpinner } from "./CustomButton.styles";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  loadingText?: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  fullWidth?: boolean;
};

export default function CustomButton({
  children,
  loading = false,
  loadingText = "Loading...",
  disabled,
  variant = "primary",
  fullWidth = true,
  ...rest
}: Props) {
  return (
    <Button {...rest} $isLoading={loading} disabled={disabled || loading}>
      {loading ? (
        <ButtonContent>
          <LoadingSpinner />
          {loadingText}
        </ButtonContent>
      ) : (
        children
      )}
    </Button>
  );
}