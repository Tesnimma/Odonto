import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import colors from "../../../config/constants/colors";
import typography from "../../../config/constants/typography";

export const StatusWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 100vh;
  padding: 48px 24px;
  text-align: center;
  background: ${colors.bgMain};
  font-family: ${typography.fontFamily.primary};
`;

export const StatusCard = styled.div`
  background: ${colors.white};
  border-radius: 16px;
  box-shadow: 0 10px 40px ${colors.shadowHover};
  padding: 40px;
  max-width: 460px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const Spinner = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 4px solid ${colors.gray200};
  border-top-color: ${colors.primary};
  animation: ${spin} 0.8s linear infinite;
`;

export const StatusIcon = styled.div<{ $variant: "success" | "error" }>`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: ${colors.white};
  background: ${({ $variant }) =>
    $variant === "success" ? colors.success : colors.error};
`;

export const StatusTitle = styled.h1`
  margin: 0;
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.textDark};
`;

export const StatusMessage = styled.p`
  margin: 0;
  max-width: 360px;
  font-size: ${typography.fontSize.sm};
  color: ${colors.textGray};
  line-height: 1.6;
`;

export const PrimaryLink = styled(Link)`
  margin-top: 8px;
  padding: 12px 24px;
  border-radius: 10px;
  background: ${colors.primary};
  color: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  text-decoration: none;
`;

export const SecondaryLink = styled(Link)`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.primary};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
