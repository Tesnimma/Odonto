import styled, { keyframes } from "styled-components";
import { Loader2 } from "lucide-react";
import { colors } from "../../../../config/constants/colors";
import { typography } from "../../../../config/constants/typography";
import { breakpoints } from "../../../../config/constants/breakpoints";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const TableWrapper = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  border: 1px solid ${colors.gray200};
  overflow-x: auto;
  margin-top: -8px;

  @media (max-width: ${breakpoints.mobile}) {
    display: none;
  }
`;

export const Table = styled.table`
  width: 100%;
  min-width: 860px;
  border-collapse: collapse;
`;

export const THead = styled.thead`
  background: ${colors.bgMain};
  border-bottom: 1px solid ${colors.gray200};
`;

export const TBody = styled.tbody``;

export const TTitle = styled.th`
  padding: 12px 16px;
  text-align: left;
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
`;

export const TLine = styled.tr`
  border-bottom: 1px solid ${colors.gray200};
  cursor: pointer;
  transition: background 0.15s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${colors.bgMain};
  }
`;

export const TRow = styled.td`
  padding: 14px 16px;
  vertical-align: middle;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const PrimaryText = styled.span`
  display: block;
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.textDark};
`;

export const SecondaryText = styled.span`
  display: block;
  margin-top: 2px;
  font-size: ${typography.fontSize.xs};
  color: ${colors.textGray};
`;

export const NotesText = styled.span`
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
`;

export const ReportIconGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${colors.secondary};
`;

export const SpinnerIcon = styled(Loader2)`
  animation: ${spin} 0.7s linear infinite;
`;

export const ReportErrorBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  background: ${colors.bgRed};
  color: ${colors.error};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
`;

export const ReportErrorDismiss = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: ${colors.error};
  cursor: pointer;
  padding: 2px;
  flex-shrink: 0;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const IconButton = styled.button<{
  $danger?: boolean;
  $secondary?: boolean;
  $muted?: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid
    ${({ $danger, $secondary, $muted }) =>
      $muted
        ? colors.gray200
        : $danger
          ? colors.error
          : $secondary
            ? colors.light
            : colors.gray200};
  background: ${colors.white};
  color: ${({ $danger, $secondary, $muted }) =>
    $muted
      ? colors.gray400
      : $danger
        ? colors.error
        : $secondary
          ? colors.secondary
          : colors.textGray};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover:not(:disabled) {
    background: ${({ $danger, $secondary }) =>
      $danger ? colors.bgRed : $secondary ? colors.bgBlue : colors.bgMain};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const MobileList = styled.ul`
  display: none;
  list-style: none;
  margin: -8px 0 0;
  padding: 0;
  background: ${colors.white};
  border: 1px solid ${colors.gray200};
  border-radius: 12px;
  overflow: hidden;

  @media (max-width: ${breakpoints.mobile}) {
    display: block;
  }
`;

export const MobileItem = styled.li`
  border-bottom: 1px solid ${colors.gray200};

  &:last-child {
    border-bottom: none;
  }
`;

export const MobileRow = styled.button`
  width: 100%;
  min-height: 56px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 12px 16px;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  font-family: ${typography.fontFamily.primary};

  &:active {
    background: ${colors.bgMain};
  }
`;

export const MobileName = styled.span`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.textDark};
`;

export const MobileSub = styled.span`
  font-size: ${typography.fontSize.xs};
  color: ${colors.textGray};
`;
