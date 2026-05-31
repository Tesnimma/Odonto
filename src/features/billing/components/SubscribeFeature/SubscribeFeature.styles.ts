import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  background: ${colors.bgMain};
  font-family: ${typography.fontFamily.primary};
`;

export const Card = styled.div`
  background: ${colors.white};
  border-radius: 16px;
  box-shadow: 0 10px 40px ${colors.shadowHover};
  padding: 40px;
  max-width: 560px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.textDark};
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
  line-height: 1.6;
`;

export const ErrorText = styled.p`
  margin: 0;
  font-size: ${typography.fontSize.sm};
  color: ${colors.error};
`;
