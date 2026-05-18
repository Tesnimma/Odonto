import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const AGE_RANGE_COLORS: Record<string, string> = {
  Kids: colors.light,
  Teens: colors.secondary,
  "Young Adults": colors.primary,
  Adults: colors.primaryDark,
  Seniors: colors.warning,
};

export const AGE_CHART_OUTER_RADIUS = "75%";
export const AGE_CHART_INNER_RADIUS = "45%";
export const AGE_CHART_PADDING_ANGLE = 2;
export const AGE_TOOLTIP_CONTENT_STYLE = {
  borderRadius: 8,
  border: `1px solid ${colors.gray200}`,
  fontFamily: typography.fontFamily.primary,
  fontSize: typography.fontSize.sm,
};

export function colorForAgeRange(range: string): string {
  return AGE_RANGE_COLORS[range] ?? colors.primary;
}

export const Card = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px ${colors.shadow};
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 320px;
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
  flex: 1;
  min-height: 240px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ChartCanvas = styled.div`
  flex: 1;
  min-height: 200px;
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

export const LegendRow = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 14px;
`;

export const LegendItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
`;

export const LegendDot = styled.span<{ $color: string }>`
  width: 10px;
  height: 10px;
  flex: 0 0 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

export const PieLabelText = styled.text`
  fill: ${colors.white};
  font-size: 11px;
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
`;
