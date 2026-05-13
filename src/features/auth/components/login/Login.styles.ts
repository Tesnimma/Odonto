import styled from "styled-components";
import typography from "../../../../config/constants/typography";
import colors from "../../../../config/constants/colors";

export const OptionsRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
  margin-top: -10px;
  font-size: ${typography.fontSize.sm};
`;

export const RememberMeWrapper = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.textGray};
`;

export const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: ${colors.primary};
`;

export const ForgotPasswordLink = styled.span`
  color: ${colors.primary};
  cursor: pointer;
  font-weight: ${typography.fontWeight.medium};

  &:hover {
    text-decoration: underline;
  }
`;
