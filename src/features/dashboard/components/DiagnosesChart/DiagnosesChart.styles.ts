import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const DIAGNOSIS_TYPE_COLORS: Record<string, string> = {
  Caries: colors.primary,
  "Impacted Tooth": colors.secondary,
  "Periapical Lesion": colors.warning,
  "Root Canal Treatment": colors.light,
  Other: colors.primaryDark,
};

export const DIAGNOSES_CHART_MARGIN = { top: 8, right: 8, bottom: 8, left: 0 };
export const GRID_STROKE_DASHARRAY = "3 3";
export const GRID_STROKE = colors.gray200;
export const AXIS_STROKE = colors.gray300;
export const DIAGNOSES_X_AXIS_TICK = { fill: colors.textGray, fontSize: 11 };
export const DIAGNOSES_Y_AXIS_TICK = { fill: colors.textGray, fontSize: 12 };
export const DIAGNOSES_TOOLTIP_CURSOR = { fill: colors.primaryOverlayLight };
export const DIAGNOSES_TOOLTIP_CONTENT_STYLE = {
  borderRadius: 8,
  border: `1px solid ${colors.gray200}`,
  fontFamily: "Arial, sans-serif",
  fontSize: 12,
};
export const DIAGNOSES_BAR_RADIUS: [number, number, number, number] = [
  6,
  6,
  0,
  0,
];

export function colorForDiagnosisType(type: string): string {
  return DIAGNOSIS_TYPE_COLORS[type] ?? colors.primary;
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
