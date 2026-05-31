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

export const SectionTitle = styled.h3`
  font-size: ${typography.fontSize.base};
  color: ${colors.textDark};
  margin: 0 0 6px 0;
  font-weight: ${typography.fontWeight.semibold};
`;

export const SectionHint = styled.p`
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
  margin: 0;
`;

export const PaymentSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const TextButton = styled.button`
  align-self: center;
  margin-top: 8px;
  padding: 8px 4px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.primary};

  &:hover {
    text-decoration: underline;
  }
`;
