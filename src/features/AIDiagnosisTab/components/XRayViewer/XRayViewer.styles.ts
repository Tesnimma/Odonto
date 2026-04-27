import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import type { SeverityLevel } from "../../../../types/diagnosis.types";
import typography from "../../../../config/constants/typography";

const severityColorMap: Record<SeverityLevel, string> = {
  urgent: colors.error,
  moderate: colors.warning,
  watch: colors.primary,
};

export const ViewerContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 320px;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PlaceholderImage = styled.div`
  width: 100%;
  height: 100%;
  background: ${colors.black};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const XrayImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

export const SvgOverlay = styled.svg`
  position: absolute;
  width: 100%;
  height: 100%;

  &:active {
    cursor: grabbing;
  }
`;

export const LegendContainer = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  padding: 8px 0 0;
  border-top: 1px solid ${colors.gray200};
  font-size: ${typography.fontSize.xs};
`;

export const LegendItem = styled.div<{ $severity: SeverityLevel }>`
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  gap: 10px;
  &::before {
    content: "";
    display: inline-block;
    width: 12px;
    height: 12px;
    background: ${({ $severity }) => severityColorMap[$severity]};
    border-radius: 2px;
    opacity: 0.7;
  }
`;
