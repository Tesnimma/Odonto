import styled, { keyframes } from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

export const ToolbarRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  background: ${colors.bgLight};
  border: 1px solid ${colors.gray200};
  border-radius: 10px;
`;

export const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const DrawButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 8px;
  background: ${colors.white};
  border: 1px solid ${colors.gray200};
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  cursor: pointer;
  transition:
    background 150ms ease,
    border-color 150ms ease,
    color 150ms ease;

  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primary};
    background: ${colors.bgLight};
  }
`;

export const CounterBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: ${colors.bgBlue};
  color: ${colors.primaryDark};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
`;

export const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  background: ${colors.primary};
  border: 1px solid ${colors.primary};
  color: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  cursor: pointer;
  transition:
    background 150ms ease,
    opacity 150ms ease;

  &:hover:not(:disabled) {
    background: ${colors.primaryDark};
    border-color: ${colors.primaryDark};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Spinner = styled.span`
  width: 14px;
  height: 14px;
  border: 2px solid ${colors.shadow};
  border-top-color: ${colors.white};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;
