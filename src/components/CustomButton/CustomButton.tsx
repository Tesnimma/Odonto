import React from "react";
import * as S from "./CustomButton.styles";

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
    <S.Btn {...rest} isLoading={loading} disabled={disabled || loading}>
      {loading ? (
        <S.ButtonContent>
          <S.LoadingSpinner />
          {loadingText}
        </S.ButtonContent>
      ) : (
        children
      )}
    </S.Btn>
  );
}