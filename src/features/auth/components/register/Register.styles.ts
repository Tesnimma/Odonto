import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";
import { FormCard as BaseFormCard } from "../AuthLayout/AuthLayout.styles";

export const FormCard = styled(BaseFormCard)`
  max-width: 540px;
`;

export const Row = styled.div`
  display: flex;
  gap: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0;
  }
`;

export const AssistantTitle = styled.h3`
  font-size: ${typography.fontSize.base};
  color: ${colors.textDark};
  margin: 0 0 20px 0;
  font-weight: ${typography.fontWeight.semibold};
`;
