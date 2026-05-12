import styled, { keyframes } from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

export const BannerContainer = styled.div<{ $status: "processing" | "done" }>`
  padding: 12px 16px;
  border-radius: 12px;
  gap: 9px;
  display: flex;
  align-items: center;
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  background: ${({ $status }) =>
    $status === "processing" ? colors.gray100 : colors.bgGreen};
  color: ${({ $status }) =>
    $status === "processing" ? colors.textGray : colors.success};
`;

export const Spinner = styled.div`
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid ${colors.gray300};
  border-top-color: ${colors.primary};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export const BannerText = styled.span`
  margin: 0;
`;

export const DateBadge = styled.span`
  display: inline-block;
  margin-left: 4px;
  color: inherit;
`;
