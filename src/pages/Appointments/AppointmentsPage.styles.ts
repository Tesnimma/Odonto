import styled, { keyframes } from "styled-components";
import { Loader2 } from "lucide-react";
import { colors } from "../../config/constants/colors";
import typography from "../../config/constants/typography";
import { breakpoints } from "../../config/constants/breakpoints";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: -18px;
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

export const SearchArea = styled.div`
  flex: 1 1 240px;
  min-width: 200px;

  @media (max-width: ${breakpoints.mobile}) {
    flex-basis: 100%;
    min-width: 0;
  }
`;

export const ViewToggle = styled.div`
  display: flex;
  border: 1px solid ${colors.gray200};
  border-radius: 8px;
  overflow: hidden;
  margin-left: auto;

  @media (max-width: ${breakpoints.mobile}) {
    margin-left: 0;
  }
`;

export const ToggleBtn = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border: none;
  cursor: pointer;
  font-family: ${typography.fontFamily};
  font-size: ${typography.fontSize.xs};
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
