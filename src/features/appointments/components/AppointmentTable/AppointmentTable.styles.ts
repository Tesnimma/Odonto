import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const TableWrapper = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${colors.gray200};
`;

export const Table = styled.table`
  width: 100%;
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
  transition: background 0.15s ease;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${colors.bgMain};
  }
`;

export const TRow = styled.td`
  padding: 14px 16px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  vertical-align: middle;
`;

export const PatientName = styled.span`
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.textDark};
`;

export const DateText = styled.span`
  display: block;
  color: ${colors.textDark};
`;

export const TimeText = styled.span`
  display: block;
  font-size: ${typography.fontSize.xs};
  color: ${colors.textGray};
  margin-top: 2px;
`;

export const NotesText = styled.span`
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const IconButton = styled.button<{ $danger?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid ${({ $danger }) => ($danger ? colors.error : colors.gray200)};
  background: ${colors.white};
  color: ${({ $danger }) => ($danger ? colors.error : colors.textGray)};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $danger }) => ($danger ? colors.bgRed : colors.bgMain)};
  }
`;