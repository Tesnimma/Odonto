import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1100;
  padding: 24px;
`;

export const Container = styled.div`
  background: ${colors.white};
  border-radius: 16px;
  width: 100%;
  max-width: 420px;
  padding: 28px;
  box-shadow: 0 20px 60px ${colors.shadowHover};
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: ${colors.bgMain};
  color: ${colors.error};
  margin: 0 auto;
`;

export const Title = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
  text-align: center;
`;

export const Message = styled.p`
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  margin: 0;
  text-align: center;
  line-height: 1.5;
`;

export const Footer = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
`;
