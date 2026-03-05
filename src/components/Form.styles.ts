import styled from "styled-components";
import colors from "../config/constants/colors";
import typography from "../config/constants/typography";

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.gradientMain};
  font-family: ${typography.fontFamily.primary};
  padding: 20px;
`;

export const Card = styled.div`
  background-color: ${colors.white};
  border-radius: 12px;
  box-shadow: 0 10px 40px ${colors.shadow};
  width: 100%;
  max-width: 450px;
  padding: 40px;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

export const Logo = styled.h1`
  font-size: ${typography.fontSize.xxl};
  margin: 0 0 10px 0;
  color: ${colors.primary};
`;

export const Subtitle = styled.p`
  color: ${colors.textGray};
  font-size: ${typography.fontSize.sm};
  margin: 0;
`;

export const FormEl = styled.form`
  display: flex;
  flex-direction: column;
`;

export const Title = styled.h2`
  font-size: ${typography.fontSize.xl};
  margin-bottom: 25px;
  color: ${colors.textDark};
  text-align: center;
`;

export const ErrorMessage = styled.div`
  background-color: ${colors.bgMain};
  color: ${colors.error};
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: ${typography.fontSize.sm};
  border-left: 4px solid ${colors.error};
`;

export const SuccessMessage = styled.p`
  background-color: ${colors.bgMain};
  color: ${colors.success};
  font-size: ${typography.fontSize.sm};

  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  border-left: 4px solid ${colors.success};
`;

export const InputGroup = styled.div`
  margin-bottom: 20px;
  flex: 1;
`;

export const EyeIcon = styled.div`
  position: absolute;
  right: 10px;
  cursor: pointer;
  color: ${colors.primary};
  font-size: 20px;
  display: flex;
  align-items: center;
`;

export const LinkText = styled.p`
  text-align: center;
  margin-top: 15px;
  font-size: ${typography.fontSize.sm};

  a {
    color: ${colors.primary};
    font-weight: ${typography.fontWeight.semibold};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;
