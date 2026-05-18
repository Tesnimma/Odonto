import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Card = styled.div`
  background: ${colors.white};
  border-radius: 12px;
  padding: 20px 22px;
  box-shadow: 0 2px 8px ${colors.shadow};
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Label = styled.span`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  line-height: 1.4;
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.secondary};
`;

export const Value = styled.h3`
  font-size: ${typography.fontSize.xxl};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
  line-height: 1.1;
`;

export const Growth = styled.span<{ $positive: boolean }>`
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${({ $positive }) => ($positive ? colors.success : colors.error)};
  display: inline-flex;
  align-items: center;
  gap: 4px;
`;
