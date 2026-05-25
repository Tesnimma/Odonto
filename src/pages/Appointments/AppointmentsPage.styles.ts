import styled, { keyframes } from "styled-components";
import { Loader2 } from "lucide-react";
import { colors } from "../../config/constants/colors";
import typography from "../../config/constants/typography";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

export const ViewToggle = styled.div`
  display: flex;
  border: 1.5px solid ${colors.gray200};
  border-radius: 8px;
  overflow: hidden;
`;

export const ToggleBtn = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: none;
  cursor: pointer;
  font-family: ${typography.fontFamily};
  font-size: ${typography.fontSize.sm};
  background: ${({ $active }) => ($active ? colors.primary : colors.white)};
  color: ${({ $active }) => ($active ? colors.white : colors.textGray)};
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $active }) => ($active ? colors.primary : colors.bgMain)};
  }
`;

export const SummaryLoading = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 32px 16px;
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
`;

export const SummarySpinner = styled(Loader2)`
  animation: ${spin} 0.7s linear infinite;
  color: ${colors.primary};
`;
