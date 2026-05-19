import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Card = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px ${colors.shadow};
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 280px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Title = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
`;

export const TableWrapper = styled.div`
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: ${typography.fontFamily.primary};
`;

export const Th = styled.th`
  text-align: left;
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.textGray};
  padding: 10px 12px;
  border-bottom: 1px solid ${colors.gray200};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const Td = styled.td`
  font-size: ${typography.fontSize.sm};
  color: ${colors.textDark};
  padding: 12px;
  border-bottom: 1px solid ${colors.gray100};
  vertical-align: middle;
`;

export const Row = styled.tr`
  &:last-child td {
    border-bottom: none;
  }
`;

export const PatientName = styled.span`
  font-weight: ${typography.fontWeight.medium};
`;

export const TimeAgo = styled.span`
  color: ${colors.textGray};
`;

export const ConfidenceDot = styled.span<{ $tone: "green" | "orange" | "red" | "gray" }>`
  display: inline-flex;
  align-items: center;
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  color: ${({ $tone }) => {
    if ($tone === "green") return colors.success;
    if ($tone === "orange") return colors.warning;
    if ($tone === "red") return colors.error;
    return colors.textGray;
  }};
`;

export const CheckButton = styled.button`
  background: ${colors.primary};
  color: ${colors.white};
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${colors.primaryDark};
  }
`;
