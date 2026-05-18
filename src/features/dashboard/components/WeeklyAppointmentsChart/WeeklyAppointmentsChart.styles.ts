import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const WEEKLY_CHART_MARGIN = { top: 8, right: 8, bottom: 8, left: 0 };
export const GRID_STROKE_DASHARRAY = "3 3";
export const GRID_STROKE = colors.gray200;
export const AXIS_STROKE = colors.gray300;
export const AXIS_TICK = { fill: colors.textGray, fontSize: 12 };
export const WEEKLY_TOOLTIP_CONTENT_STYLE = {
  borderRadius: 8,
  border: `1px solid ${colors.gray200}`,
  fontFamily: "Arial, sans-serif",
  fontSize: 12,
};
export const WEEKLY_LINE_STROKE = colors.secondary;
export const WEEKLY_LINE_STROKE_WIDTH = 3;
export const WEEKLY_LINE_DOT = { r: 4, fill: colors.primary };
export const WEEKLY_LINE_ACTIVE_DOT = { r: 6 };

export const Card = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px ${colors.shadow};
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 360px;
  width: 100%;
`;

export const Title = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
`;

export const Subtitle = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;

export const ChartArea = styled.div`
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
`;

export const EmptyMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 240px;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
`;
