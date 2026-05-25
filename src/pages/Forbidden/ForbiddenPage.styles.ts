import styled from "styled-components";
import { Link } from "react-router-dom";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 100vh;
  padding: 48px 24px;
  text-align: center;
  background: ${colors.bgMain};
`;

export const Code = styled.p`
  margin: 0;
  font-family: ${typography.fontFamily.primary};
  font-size: 64px;
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.primary};
  line-height: 1;
`;

export const Title = styled.h1`
  margin: 0;
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.textDark};
`;

export const Message = styled.p`
  margin: 0;
  max-width: 420px;
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
`;

export const BackLink = styled(Link)`
  margin-top: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  background: ${colors.primary};
  color: ${colors.white};
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  text-decoration: none;
`;
