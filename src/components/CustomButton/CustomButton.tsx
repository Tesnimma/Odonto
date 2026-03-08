import React from "react";
import { Button, ButtonContent, LoadingSpinner, type ButtonSize, type ButtonVariant } from "./CustomButton.styles";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  loadingText?: React.ReactNode;
  size?: ButtonSize;
   variant?: ButtonVariant;
  fullWidth?: boolean;
  active?: boolean; 
};

export default function CustomButton({
  variant = "primary",
  size = "md",
  fullWidth = true,
  active = false,
  loading = false,
  loadingText = "Loading...",
  disabled,
  children,
  ...rest
}: Props) {
  return (
    <Button
      {...rest}
      $isLoading={loading}
      $fullWidth={fullWidth}
      $variant={variant}
      $size={size}
      $active={active}
      disabled={disabled || loading}
    >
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