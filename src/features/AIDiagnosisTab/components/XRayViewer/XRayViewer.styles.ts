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

export const ZoomStage = styled.div<{
  $isDragging: boolean;
  $isPannable: boolean;
  $panX: number;
  $panY: number;
  $zoom: number;
}>`
  position: relative;
  width: 100%;
  height: 100%;
  cursor: ${({ $isDragging, $isPannable }) =>
    $isDragging ? "grabbing" : $isPannable ? "grab" : "zoom-in"};
  touch-action: none;
  transform: translate(${({ $panX }) => $panX}px, ${({ $panY }) => $panY}px)
    scale(${({ $zoom }) => $zoom});
  transform-origin: center;
  transition: ${({ $isDragging }) => ($isDragging ? "none" : "transform 160ms ease")};
`;

export const ZoomControls = styled.div`
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border-radius: 8px;
  background: ${colors.white};
  box-shadow: 0 8px 20px ${colors.boxShadow};
`;

export const ZoomControlButton = styled.button`
  width: 32px;
  height: 32px;
  border: 1px solid ${colors.gray200};
  border-radius: 6px;
  background: ${colors.white};
  color: ${colors.textDark};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    border-color 150ms ease,
    color 150ms ease,
    background 150ms ease;

  &:hover:not(:disabled) {
    border-color: ${colors.primary};
    color: ${colors.primary};
    background: ${colors.bgLight};
  }

  &:disabled {
    color: ${colors.gray400};
    cursor: not-allowed;
    opacity: 0.65;
  }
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

export const SvgOverlay = styled.svg<{ $drawMode?: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: ${({ $drawMode }) => ($drawMode ? "auto" : "none")};
  cursor: ${({ $drawMode }) => ($drawMode ? "crosshair" : "default")};
  touch-action: ${({ $drawMode }) => ($drawMode ? "none" : "auto")};
  -webkit-user-select: none;
  user-select: none;

  &:active {
    cursor: ${({ $drawMode }) => ($drawMode ? "crosshair" : "grabbing")};
  }
`;

export const DrawPreviewRect = styled.rect`
  fill: ${colors.primaryOverlay};
  stroke: ${colors.primary};
  stroke-width: 2;
  stroke-dasharray: 6 4;
  pointer-events: none;
  vector-effect: non-scaling-stroke;
`;

export const ManualAnnotationRect = styled.rect`
  fill: ${colors.primaryOverlay};
  stroke: ${colors.primary};
  stroke-width: 2;
  stroke-opacity: 0.8;
  pointer-events: none;
  vector-effect: non-scaling-stroke;
`;

export const ManualAnnotationGroup = styled.g`
  pointer-events: auto;
`;

export const ManualLabelBackground = styled.rect`
  fill: ${colors.white};
  fill-opacity: 0.95;
  stroke: ${colors.primary};
  stroke-width: 1;
  stroke-opacity: 0.6;
  pointer-events: none;
`;

export const ManualLabelText = styled.text`
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.semibold};
  fill: ${colors.primary};
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
`;

export const ManualRemoveCircle = styled.circle`
  fill: ${colors.error};
  stroke: ${colors.white};
  stroke-width: 1;
  cursor: pointer;
  pointer-events: auto;
`;

export const ManualRemoveText = styled.text`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.bold};
  fill: ${colors.white};
  cursor: pointer;
  pointer-events: auto;
  -webkit-user-select: none;
  user-select: none;
`;

export const FeedbackOverlayRect = styled.rect<{
  $type: "approved" | "rejected";
}>`
  fill: ${({ $type }) =>
    $type === "approved" ? colors.successOverlay : colors.errorOverlay};
  stroke: ${({ $type }) => ($type === "approved" ? colors.success : colors.error)};
  stroke-width: 3;
  stroke-opacity: 0.9;
  pointer-events: none;
  opacity: ${({ $type }) => ($type === "approved" ? 1 : 0.55)};
  vector-effect: non-scaling-stroke;
`;

export const CropRect = styled.rect`
  fill: ${colors.primaryOverlayLight};
  stroke: ${colors.primary};
  stroke-width: 2;
  cursor: move;
  vector-effect: non-scaling-stroke;
`;

export const CropHandle = styled.rect`
  fill: ${colors.white};
  stroke: ${colors.primary};
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
`;

export const DrawHintBanner = styled.div`
  position: absolute;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 16px;
  background: ${colors.white};
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  border-radius: 999px;
  box-shadow: 0 4px 12px ${colors.shadowHover};
  z-index: 2;
  pointer-events: none;
`;

export const DrawActionsBar = styled.div`
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  padding: 8px 12px;
  background: ${colors.white};
  border-radius: 12px;
  box-shadow: 0 8px 24px ${colors.shadowHover};
  z-index: 3;
`;

export const DrawActionButton = styled.button<{ $primary?: boolean }>`
  padding: 8px 14px;
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  cursor: pointer;
  border: 1px solid
    ${({ $primary }) => ($primary ? colors.primary : colors.gray200)};
  background: ${({ $primary }) =>
    $primary ? colors.primary : colors.white};
  color: ${({ $primary }) => ($primary ? colors.white : colors.textDark)};
  transition:
    background 150ms ease,
    border-color 150ms ease,
    color 150ms ease;

  &:hover:not(:disabled) {
    background: ${({ $primary }) =>
      $primary ? colors.primaryDark : colors.gray100};
    border-color: ${({ $primary }) =>
      $primary ? colors.primaryDark : colors.gray400};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const LightboxOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.overlay};
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LightboxFrame = styled.div`
  position: relative;
  display: flex;
  max-width: 90vw;
  max-height: 90vh;
`;

export const LightboxImage = styled.img`
  max-width: 90vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
`;

export const LightboxClose = styled.button`
  position: absolute;
  top: 20px;
  right: 24px;
  background: none;
  border: none;
  color: ${colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 8px;
  transition: background 0.15s ease;

  &:hover {
    background: ${colors.shadow};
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
