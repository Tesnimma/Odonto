import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";


const severityBgMap = {
  urgent: colors.bgRed,
  moderate: colors.bgYellow,
  watch: colors.bgBlue,
};

const severityTextMap = {
  urgent: colors.error,
  moderate: colors.warning,
  watch: colors.primary,
};

type ValidationStatus = "confirmed" | "rejected" | "none";

const statusBorderMap: Record<ValidationStatus, string> = {
  confirmed: colors.success,
  rejected: colors.error,
  none: colors.gray200,
};

const statusBackgroundMap: Record<ValidationStatus, string> = {
  confirmed: colors.bgGreen,
  rejected: colors.bgRed,
  none: colors.white,
};

export const ItemContainer = styled.div<{
  $isSelected: boolean;
  $status: ValidationStatus;
}>`
  padding: 12px;
  border: 2px solid
    ${({ $isSelected, $status }) =>
      $status !== "none"
        ? statusBorderMap[$status]
        : $isSelected
          ? colors.primary
          : statusBorderMap.none};
  border-radius: 10px;
  background: ${({ $isSelected, $status }) =>
    $status !== "none"
      ? statusBackgroundMap[$status]
      : $isSelected
        ? colors.bgLight
        : statusBackgroundMap.none};
  cursor: pointer;
  transition: all 150ms ease;

  &:hover {
    border-color: ${({ $status }) =>
      $status !== "none" ? statusBorderMap[$status] : colors.primary};
    background: ${({ $status }) =>
      $status !== "none" ? statusBackgroundMap[$status] : colors.bgLight};
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
`;

export const FindingName = styled.h4`
  margin: 0;
  color: ${colors.textDark};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  flex: 1;
`;

export const SeverityBadge = styled.span<{
  $severity: "urgent" | "moderate" | "watch";
}>`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 12px;
  background: ${({ $severity }) => severityBgMap[$severity]};
  color: ${({ $severity }) => severityTextMap[$severity]};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  white-space: nowrap;
  flex-shrink: 0;
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

export const ValidationActions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const ValidationIconButton = styled.button<{
  $active: boolean;
  $type: "confirm" | "reject";
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: ${({ $type }) => ($type === "confirm" ? colors.success : colors.error)};
  cursor: pointer;
  transition: all 150ms ease;
  opacity: ${({ $active }) => ($active ? 1 : 0.65)};

  &:hover {
    opacity: 1;
    background: ${({ $type }) =>
      $type === "confirm" ? colors.bgGreen : colors.bgRed};
    border-radius: 999px;
  }

  &:focus-visible {
    outline: none;
    opacity: 1;
  }
`;

export const ToothReference = styled.p`
  margin: 0 0 8px 0;
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
`;

export const ConfidenceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ConfidenceLabel = styled.span`
  color: ${colors.textGray};
  font-size: ${typography.fontSize.xs};
  min-width: 80px;
`;

export const ConfidenceBar = styled.div`
  flex: 1;
  height: 4px;
  background: ${colors.gray200};
  border-radius: 2px;
  overflow: hidden;
`;

export const ConfidenceFill = styled.div<{ $percentage: number }>`
  height: 100%;
  background: ${colors.primary};
  width: ${({ $percentage }) => $percentage}%;
  transition: width 200ms ease;
`;
