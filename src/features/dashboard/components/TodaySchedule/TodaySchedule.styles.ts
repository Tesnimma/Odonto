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

export const ViewAll = styled.button`
  background: none;
  border: none;
  color: ${colors.primary};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  cursor: pointer;
  padding: 0;

  &:hover {
    text-decoration: underline;
  }
`;

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: ${colors.bgLight};
  border-radius: 10px;
`;

export const PatientBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const PatientName = styled.span`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Time = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const StatusBadge = styled.span<{ $tone: "blue" | "green" | "yellow" | "red" }>`
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  padding: 4px 10px;
  border-radius: 20px;
  flex-shrink: 0;
  background: ${({ $tone }) => {
    if ($tone === "green") return colors.bgGreen;
    if ($tone === "yellow") return colors.bgYellow;
    if ($tone === "red") return colors.bgRed;
    return colors.bgBlue;
  }};
  color: ${({ $tone }) => {
    if ($tone === "green") return colors.success;
    if ($tone === "yellow") return colors.warning;
    if ($tone === "red") return colors.error;
    return colors.primaryDark;
  }};
`;
