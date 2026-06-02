import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";
import { breakpoints } from "../../../../config/constants/breakpoints";

export const ToolbarBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;

  @media (max-width: ${breakpoints.mobile}) {
    gap: 8px;
    justify-content: space-between;
  }
`;

export const Side = styled.div<{ $align?: "start" | "end" }>`
  flex: 1 1 0;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: ${({ $align }) =>
    $align === "end" ? "flex-end" : "flex-start"};

  @media (max-width: ${breakpoints.mobile}) {
    flex: 0 0 auto;
  }
`;

export const Center = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: ${breakpoints.mobile}) {
    order: 3;
    flex-basis: 100%;
    justify-content: center;
  }
`;

export const ArrowButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid ${colors.gray200};
  border-radius: 8px;
  background: ${colors.white};
  color: ${colors.textDark};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: ${colors.bgMain};
    border-color: ${colors.primary};
    color: ${colors.primary};
  }
`;

export const Label = styled.span`
  min-width: 140px;
  text-align: center;
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.textDark};

  @media (max-width: ${breakpoints.mobile}) {
    min-width: 0;
    font-size: ${typography.fontSize.sm};
  }
`;

export const TodayButton = styled.button`
  border: none;
  background: none;
  padding: 4px 6px;
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.textGray};
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: ${colors.primary};
  }
`;

export const ViewSwitch = styled.div`
  display: flex;
  border: 1px solid ${colors.gray200};
  border-radius: 8px;
  overflow: hidden;
`;

export const ViewButton = styled.button<{ $active: boolean }>`
  border: none;
  cursor: pointer;
  padding: 6px 10px;
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.xs};
  background: ${({ $active }) => ($active ? colors.primary : colors.white)};
  color: ${({ $active }) => ($active ? colors.white : colors.textGray)};
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $active }) => ($active ? colors.primary : colors.bgMain)};
  }
`;
