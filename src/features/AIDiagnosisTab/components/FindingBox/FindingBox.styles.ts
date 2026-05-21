import styled, { css } from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

const severityColors = {
  urgent: colors.error,
  moderate: colors.warning,
  watch: colors.primary,
};

export const BoxGroup = styled.g`
  cursor: pointer;
  pointer-events: auto;
`;

export const BoxRect = styled.rect<{
  $severity: "urgent" | "moderate" | "watch";
  $isSelected: boolean;
}>`
  fill: ${({ $severity }) => severityColors[$severity]};
  fill-opacity: 0.15;
  stroke: ${({ $severity }) => severityColors[$severity]};
  stroke-width: ${({ $isSelected }) => ($isSelected ? 3 : 2)};
  stroke-opacity: 0.8;
  transition:
    stroke-width 150ms ease,
    filter 150ms ease;

  ${({ $isSelected }) =>
    $isSelected &&
    css`
      filter: drop-shadow(0 0 6px ${severityColors.urgent});
      stroke-width: 3;
    `}

  &:hover {
    stroke-width: 3;
  }
`;

export const BoxLabel = styled.text<{
  $severity: "urgent" | "moderate" | "watch";
}>`
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.semibold};
  fill: ${({ $severity }) => severityColors[$severity]};
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
`;

export const LabelBackground = styled.rect<{
  $severity: "urgent" | "moderate" | "watch";
}>`
  fill: ${colors.white};
  fill-opacity: 0.95;
  stroke: ${({ $severity }) => severityColors[$severity]};
  stroke-width: 1;
  stroke-opacity: 0.6;
`;
