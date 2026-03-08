import styled, { css } from "styled-components";
import typography from "../../config/constants/typography";
import colors from "../../config/constants/colors";

export type ButtonVariant = "primary" | "outline" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const sizeStyles = {
  sm: css`
    padding: 8px 16px;
    font-size: ${typography.fontSize.sm};
  `,
  md: css`
    padding: 14px 24px;
    font-size: ${typography.fontSize.base};
  `,
  lg: css`
    padding: 16px 32px;
    font-size: ${typography.fontSize.lg};
  `,
};

const variantStyles = {
  primary: css`
    background-color: ${colors.primary};
    color: ${colors.white};
    border: 2px solid transparent;

    &:hover:not(:disabled) {
      background-color: ${colors.secondary};
      box-shadow: 0 4px 12px ${colors.shadow};
    }
  `,
  outline: css`
    background-color: ${colors.white};
    color: ${colors.textGray};
    border: 2px solid ${colors.gray200};

    &:hover:not(:disabled) {
      border-color: ${colors.primary};
      color: ${colors.primary};
    }
  `,
  danger: css`
    background-color: ${colors.error};
    color: ${colors.white};
    border: 2px solid transparent;

    &:hover:not(:disabled) {
      background-color: ${colors.error};
      box-shadow: 0 4px 12px ${colors.shadow};
    }
  `,
};

export const Button = styled.button<{
  $isLoading?: boolean;
  $fullWidth?: boolean;
  $variant: ButtonVariant;
  $size: ButtonSize;
  $active?: boolean;
}>`
  width: ${(p) => (p.$fullWidth ? "100%" : "auto")};
  border-radius: 8px;
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  cursor: ${(p) => (p.$isLoading || p.disabled ? "not-allowed" : "pointer")};
  opacity: ${(p) => (p.$isLoading || p.disabled ? 0.6 : 1)};
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  flex-shrink: 0;

  ${(p) => sizeStyles[p.$size]}
  ${(p) => variantStyles[p.$variant]}

  ${(p) =>
    p.$active &&
    css`
      background-color: ${colors.primary};
      border-color: ${colors.primary};
      color: ${colors.white};

      &:hover:not(:disabled) {
        background-color: ${colors.primary};
        color: ${colors.white};
      }
    `}
`;

export const LoadingSpinner = styled.span`
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid ${colors.white};
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 0.6s linear infinite;
  margin-right: 8px;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const ButtonContent = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;
