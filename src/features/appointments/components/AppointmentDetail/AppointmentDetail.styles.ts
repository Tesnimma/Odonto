import styled, { keyframes, css } from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 ${colors.errorOverlay};
  }
  70% {
    box-shadow: 0 0 0 12px ${colors.overlay};
  }
  100% {
    box-shadow: 0 0 0 0 ${colors.shadowHover};
  }
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const InfoLabel = styled.span`
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  text-transform: uppercase;
`;

export const InfoValue = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const NotesBox = styled.div`
  background: ${colors.bgMain};
  border-radius: 8px;
  padding: 12px 14px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 8px;
  border-top: 1px solid ${colors.gray200};
`;

export const MicButton = styled.button<{
  $isRecording?: boolean;
  $isProcessing?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid ${colors.gray200};
  background: ${colors.white};
  color: ${colors.primary};
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

  &:hover:not(:disabled) {
    background: ${colors.bgMain};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  ${({ $isRecording }) =>
    $isRecording &&
    css`
      background: ${colors.error};
      color: ${colors.white};
      border-color: ${colors.error};
      animation: ${pulse} 1.4s ease-out infinite;

      &:hover:not(:disabled) {
        background: ${colors.error};
      }
    `}

  ${({ $isProcessing }) =>
    $isProcessing &&
    css`
      color: ${colors.textGray};
    `}
`;

export const RecordingArea = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const RecordingStatus = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
`;

export const RecordingError = styled.span`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.error};
`;