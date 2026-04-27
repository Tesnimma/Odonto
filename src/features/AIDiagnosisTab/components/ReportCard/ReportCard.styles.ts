import styled, { keyframes } from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  border: 1px solid ${colors.gray200};
  border-radius: 12px;
  background: ${colors.white};
  overflow: hidden;
`;

export const CardHeader = styled.div`
  padding: 16px;
  background: ${colors.primaryDark};
  color: ${colors.white};
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: ${typography.fontWeight.semibold};
  font-size: ${typography.fontSize.base};
`;

export const CardBody = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const StatusLine = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${typography.fontSize.sm};
  color: ${colors.textDark};
`;

export const StatusDot = styled.span<{
  $status: "pending" | "partial" | "complete";
}>`
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({ $status }) => {
    switch ($status) {
      case "pending":
        return colors.gray400;
      case "partial":
        return colors.warning;
      case "complete":
        return colors.success;
    }
  }};

  ${({ $status }) =>
    $status === "partial" &&
    `
    animation: ${pulse} 1.5s ease-in-out infinite;
  `}
`;

export const SummaryText = styled.p`
  margin: 0;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  line-height: 1.4;
`;

export const GenerateButton = styled.button<{ $loading?: boolean }>`
  width: 100%;
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  background: ${({ $loading }) => ($loading ? colors.primary : colors.primary)};
  color: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  cursor: pointer;
  transition: all 150ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    background: ${colors.light};
  }

  &:disabled {
    background: ${colors.gray300};
    cursor: not-allowed;
    opacity: 0.6;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }
`;

export const ReportPreviewContainer = styled.div`
  animation: ${fadeIn} 300ms ease;
`;

export const ReportPreviewBox = styled.div`
  max-height: 200px;
  overflow-y: auto;
  padding: 12px;
  background: ${colors.bgLight};
  border: 1px solid ${colors.gray200};
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  color: ${colors.textDark};
  margin-bottom: 12px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.gray300};
    border-radius: 2px;
  }
`;

export const ReportSection = styled.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const ReportSectionTitle = styled.h5`
  margin: 0 0 6px 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${colors.primary};
`;

export const ReportText = styled.p`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  line-height: 1.5;
`;

export const ReportItem = styled.div<{ $rejected?: boolean }>`
  padding: 6px 0;
  color: ${({ $rejected }) => ($rejected ? colors.textGray : colors.textDark)};
  text-decoration: ${({ $rejected }) => ($rejected ? "line-through" : "none")};
  opacity: ${({ $rejected }) => ($rejected ? 0.6 : 1)};

  &::before {
    content: ${({ $rejected }) => ($rejected ? '"✗ "' : '"• "')};
    color: ${({ $rejected }) => ($rejected ? colors.error : colors.success)};
    font-weight: ${typography.fontWeight.semibold};
    margin-right: 4px;
  }
`;

export const DownloadButton = styled.button`
  width: 100%;
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  background: ${colors.success};
  color: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  cursor: pointer;
  transition: all 150ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover {
    background: ${colors.success};
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const LoadingSpinner = styled.span`
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid ${colors.boxShadow};
  border-top-color: ${colors.white};
  border-radius: 50%;
  animation: ${keyframes`
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  `} 0.8s linear infinite;
`;

export const SuccessIcon = styled.span`
  display: inline-block;
  width: 14px;
  height: 14px;
  color: ${colors.white};
  font-weight: ${typography.fontWeight.bold};
`;
