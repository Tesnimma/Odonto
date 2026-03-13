import styled from "styled-components";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const Wrapper = styled.div`
  position: relative;
`;

export const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  background: ${colors.white};
  border-radius: 12px;
  box-shadow: 0 8px 32px ${colors.shadowHover};
  border: 1px solid ${colors.gray200};
  min-width: 180px;
  z-index: 200;
  overflow: hidden;
`;

export const UserInfo = styled.div`
  padding: 16px;
  border-bottom: 1px solid ${colors.gray200};
`;

export const UserName = styled.p`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  margin: 0 0 2px 0;
`;

export const UserRole = styled.p`
  font-size: ${typography.fontSize.xs};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textGray};
  margin: 0;
`;

export const MenuList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 8px 0;
`;

export const MenuItem = styled.li``;

export const MenuButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: ${typography.fontSize.sm};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textDark};
  transition: background 0.15s ease;
  text-align: left;

  svg {
    color: ${colors.textGray};
    flex-shrink: 0;
  }

  &:hover {
    background: ${colors.bgMain};
  }
`;

export const LogoutButton = styled(MenuButton)`
  color: ${colors.error};
  border-top: 1px solid ${colors.gray200};
  margin-top: 4px;

  svg {
    color: ${colors.error};
  }
`;