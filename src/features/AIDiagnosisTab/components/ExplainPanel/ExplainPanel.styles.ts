import styled, { keyframes } from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";
import type { SeverityLevel } from "../../../../types/diagnosis.types";

export const severityColorMap: Record<SeverityLevel, string> = {
  urgent: colors.error,
  moderate: colors.warning,
  watch: colors.primary,
};

const slideInRight = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const slideInUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

export const Panel = styled.aside<{ $severity: SeverityLevel }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 400px;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  background: ${colors.white};
  box-shadow: -12px 0 32px ${colors.shadowHover};
  animation: ${slideInRight} 200ms ease-out;

  @media (max-width: 640px) {
    top: auto;
    left: 0;
    width: 100%;
    max-height: 82vh;
    border-left: none;
    border-top: 4px solid ${({ $severity }) => severityColorMap[$severity]};
    border-radius: 16px 16px 0 0;
    box-shadow: 0 -12px 32px ${colors.shadowHover};
    animation: ${slideInUp} 200ms ease-out;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 20px 12px;
  border-bottom: 1px solid ${colors.gray200};
`;

export const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const Title = styled.h2<{ $severity: SeverityLevel }>`
  margin: 0;
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${({ $severity }) => severityColorMap[$severity]};
`;

export const Subtitle = styled.span`
  font-size: ${typography.fontSize.xs};
  color: ${colors.textGray};
`;

export const CloseButton = styled.button`
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border: 1px solid ${colors.gray200};
  border-radius: 8px;
  background: ${colors.white};
  color: ${colors.textGray};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background 150ms ease,
    color 150ms ease;

  &:hover {
    background: ${colors.gray100};
    color: ${colors.textDark};
  }
`;

export const Body = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ConfidenceBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ConfidenceHeader = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: ${typography.fontSize.xs};
  color: ${colors.textGray};
`;

export const ConfidenceValue = styled.span<{ $severity: SeverityLevel }>`
  font-weight: ${typography.fontWeight.semibold};
  color: ${({ $severity }) => severityColorMap[$severity]};
`;

export const ConfidenceTrack = styled.div`
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: ${colors.gray200};
  overflow: hidden;
`;

export const ConfidenceFill = styled.div<{
  $severity: SeverityLevel;
  $pct: number;
}>`
  height: 100%;
  width: ${({ $pct }) => Math.max(0, Math.min(100, $pct))}%;
  border-radius: 999px;
  background: ${({ $severity }) => severityColorMap[$severity]};
  transition: width 300ms ease;
`;

export const HeatmapImage = styled.img`
  width: 100%;
  display: block;
  border-radius: 10px;
  background: ${colors.black};
`;

export const Caption = styled.p`
  margin: 0;
  font-size: ${typography.fontSize.xs};
  line-height: 1.5;
  color: ${colors.textGray};
`;

export const ExplanationBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const SectionLabel = styled.h3`
  margin: 0;
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: ${colors.textGray};
`;

export const Explanation = styled.p`
  margin: 0;
  font-size: ${typography.fontSize.sm};
  line-height: 1.6;
  color: ${colors.textDark};
`;

export const Skeleton = styled.div<{ $h: number }>`
  width: 100%;
  height: ${({ $h }) => $h}px;
  border-radius: 8px;
  background: linear-gradient(
    90deg,
    ${colors.gray100} 25%,
    ${colors.gray200} 37%,
    ${colors.gray100} 63%
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`;

export const ErrorBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 10px;
  background: ${colors.bgRed};
  border: 1px solid ${colors.error};
`;

export const ErrorText = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${typography.fontSize.sm};
  color: ${colors.textDark};
`;

export const RetryButton = styled.button`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid ${colors.error};
  background: ${colors.white};
  color: ${colors.error};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  cursor: pointer;
  transition: background 150ms ease;

  &:hover {
    background: ${colors.bgRed};
  }
`;
