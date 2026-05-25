import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Title = styled.h3`
  margin: 0;
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
`;

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const SectionLabel = styled.span`
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  text-transform: uppercase;
`;

export const SectionValue = styled.div`
  background: ${colors.bgMain};
  border-radius: 8px;
  padding: 12px 14px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  white-space: pre-wrap;
`;

export const PrescriptionList = styled.ul`
  margin: 0;
  padding: 12px 14px 12px 32px;
  background: ${colors.bgMain};
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const PrescriptionItem = styled.li`
  line-height: 1.4;
`;

export const EmptyValue = styled.span`
  font-style: italic;
  color: ${colors.textGray};
`;
