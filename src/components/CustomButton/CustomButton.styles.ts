import styled from "styled-components";
import typography from "../../config/constants/typography";
import colors from "../../config/constants/colors";


export const Button = styled.button<{ $isLoading?: boolean }>`
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.bold};
  cursor: ${(p) => (p.$isLoading || p.disabled ? "not-allowed" : "pointer")};
  border: none;
  color: ${colors.white};
  background-color: ${colors.primary};
  transition: all 0.2s ease;
  opacity: ${(p) => (p.$isLoading || p.disabled ? 0.6 : 1)};

  &:hover:not(:disabled) {
    background-color: ${colors.secondary};

    box-shadow: 0 4px 12px ${colors.shadow};
  }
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
