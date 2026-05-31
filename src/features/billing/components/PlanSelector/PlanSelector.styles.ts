import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const CardsGrid = styled.div`
  display: flex;
  gap: 16px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

export const PlanCard = styled.button<{ $selected: boolean }>`
  position: relative;
  flex: 1;
  text-align: left;
  cursor: pointer;
  background: ${colors.white};
  border: 2px solid
    ${({ $selected }) => ($selected ? colors.primary : colors.gray200)};
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  box-shadow: ${({ $selected }) =>
    $selected ? `0 0 0 3px ${colors.boxShadow}` : "none"};

  &:hover {
    border-color: ${colors.primary};
  }
`;

export const PlanLabel = styled.span`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.textDark};
`;

export const PlanPrice = styled.span`
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.primary};
`;

export const PlanPeriod = styled.span`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.normal};
  color: ${colors.textGray};
`;

export const SaveBadge = styled.span`
  position: absolute;
  top: -10px;
  right: 16px;
  background: ${colors.success};
  color: ${colors.white};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  padding: 4px 10px;
  border-radius: 999px;
`;

export const MonthsFree = styled.span`
  font-size: ${typography.fontSize.xs};
  color: ${colors.success};
  font-weight: ${typography.fontWeight.medium};
`;

export const StateText = styled.p`
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
  margin: 0;
`;

export const ErrorText = styled.p`
  font-size: ${typography.fontSize.sm};
  color: ${colors.error};
  margin: 0;
`;
