import styled from "styled-components";
import colors from "../../constants/colors";
import typography from "../../constants/typography";

export const Button = styled.button<{ isLoading?: boolean }>`
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.bold};
  cursor: ${(p) => (p.isLoading || p.disabled ? "not-allowed" : "pointer")};
  border: none;
  color: ${colors.white};
  background-color: ${colors.primary};
  transition: all 0.3s ease;
  opacity: ${(p) => (p.isLoading || p.disabled ? 0.6 : 1)};

  &:hover:not(:disabled) {
    background-color: ${colors.secondary};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px ${colors.shadow};
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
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