import styled, { css } from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export type BadgeVariant = "primary" | "success" | "warning" | "error" | "light";

const variantStyles = {
  primary: css`
    background: ${colors.primary};
    color: ${colors.white};
  `,
  success: css`
    background: ${colors.success};
    color: ${colors.white};
  `,
  warning: css`
    background: ${colors.warning};
    color: ${colors.white};
  `,
  error: css`
    background: ${colors.error};
    color: ${colors.white};
  `,
  light: css`
    background: ${colors.light};
    color: ${colors.primaryDark};
  `,
};

export const BadgeWrapper = styled.span<{ $variant: BadgeVariant }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  letter-spacing: 0.3px;
  white-space: nowrap;
  ${({ $variant }) => variantStyles[$variant]}
`;