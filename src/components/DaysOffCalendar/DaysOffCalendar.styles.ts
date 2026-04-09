import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const CalendarShell = styled.div`
  display: grid;
  gap: 16px;
  padding: 20px;
  border: 1px solid ${colors.gray200};
  border-radius: 20px;
  background: ${colors.white};
`;

export const CalendarToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const ToolbarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const MonthLabel = styled.h4`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.lg};
`;

export const NavButtons = styled.div`
  display: flex;
  gap: 8px;
`;

export const NavButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid ${colors.gray200};
  border-radius: 10px;
  background: ${colors.white};
  color: ${colors.textDark};
  cursor: pointer;

  &:hover {
    background: ${colors.bgMain};
  }
`;

export const WeekdayRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
`;

export const WeekdayLabel = styled.span`
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.bold};
  text-transform: uppercase;
  text-align: center;
`;

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
`;

export const DayButton = styled.button<{
  $selected?: boolean;
  $weekdayDisabled?: boolean;
  $outsideMonth?: boolean;
  $past?: boolean;
  $preview?: boolean;
}>`
  min-height: 64px;
  padding: 8px;
  border: 1px solid
    ${({ $selected, $preview }) =>
      $selected || $preview ? colors.primary : colors.gray200};
  border-radius: 14px;
  background: ${({ $selected, $preview, $weekdayDisabled }) => {
    if ($selected) return colors.primary;
    if ($preview) return colors.bgBlue;
    if ($weekdayDisabled) return colors.bgMain;
    return colors.white;
  }};
  color: ${({ $selected }) => ($selected ? colors.white : colors.textDark)};
  opacity: ${({ $past, $outsideMonth, $selected }) =>
    $selected ? 1 : $outsideMonth ? 0.55 : $past ? 0.72 : 1};
  cursor: pointer;
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    opacity 0.15s ease,
    color 0.15s ease;

  &:hover {
    border-color: ${({ $selected }) => ($selected ? colors.primary : colors.gray300)};
  }
`;

export const DayNumber = styled.span`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
`;

export const CalendarEmptyState = styled.p`
  margin: 0;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
`;
