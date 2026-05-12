import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 99;
  background: ${colors.white};
  border-bottom: 1px solid ${colors.gray200};
  padding: 0 36px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 8px ${colors.shadowHover};
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const WelcomeText = styled.h2`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0;
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: none;
  background: ${colors.gray100};
  color: ${colors.gray600};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
  position: relative;

  svg {
    width: 18px;
    height: 18px;
  }

  &:hover {
    background: ${colors.gray200};
    color: ${colors.textDark};
  }
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 7px;
  height: 7px;
  background: ${colors.error};
  border-radius: 50%;
  border: 1.5px solid ${colors.white};
`;

export const AvatarButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${colors.primary};
  color: ${colors.white};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 4px;
  letter-spacing: 0.5px;
  transition: all 0.15s ease;

  &:hover {
    background: ${colors.primaryDark};
  }
`;
export const AvatarWrapper = styled.div`
  position: relative;
`;

export const NotificationBadge = styled.span`
  position: absolute;
  top: 6px;
  right: 6px;
  min-width: 16px;
  height: 16px;
  background: ${colors.error};
  border-radius: 8px;
  border: 1.5px solid ${colors.white};
  font-size: 9px;
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
`;

export const NotificationWrapper = styled.div`
  position: relative;
`;