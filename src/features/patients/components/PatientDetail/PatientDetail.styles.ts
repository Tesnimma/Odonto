import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

export const Tabs = styled.div`
  display: flex;
  border-bottom: 2px solid ${colors.gray200};
  margin-bottom: 24px;
`;

export const Tab = styled.button<{ $active: boolean }>`
  padding: 10px 20px;
  background: none;
  border: none;
  border-bottom: 2px solid ${({ $active }) => ($active ? colors.primary : "transparent")};
  margin-bottom: -2px;
  font-size: ${typography.fontSize.sm};
  font-weight: ${({ $active }) => ($active ? typography.fontWeight.bold : typography.fontWeight.normal)};
  font-family: ${typography.fontFamily.primary};
  color: ${({ $active }) => ($active ? colors.primary : colors.textGray)};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    color: ${colors.primary};
  }
`;

export const TabContent = styled.div`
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

export const SectionTitle = styled.h4`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0 0 12px 0;
`;

export const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Tag = styled.span`
  padding: 4px 12px;
  background: ${colors.bgMain};
  border-radius: 20px;
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  border: 1px solid ${colors.gray200};
`;

export const NoneText = styled.span`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  font-style: italic;
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  margin-top: 8px;
  border-top: 1px solid ${colors.gray200};
`;