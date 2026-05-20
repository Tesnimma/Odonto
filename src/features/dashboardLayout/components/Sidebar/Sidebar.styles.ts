import styled, { css } from "styled-components";
import { NavLink } from "react-router-dom";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

export const SIDEBAR_WIDTH_EXPANDED = "260px";
export const SIDEBAR_WIDTH_COLLAPSED = "78px";
const BREAKPOINT = "768px";

export const SidebarWrapper = styled.aside<{
  $isOpen: boolean;
  $isCollapsed: boolean;
}>`
  width: ${({ $isCollapsed }) =>
    $isCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED};
  min-width: ${({ $isCollapsed }) =>
    $isCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED};
  background: ${colors.primaryDark};
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 100;
  box-shadow: ${colors.shadow};
  transition: width 0.25s ease, min-width 0.25s ease, transform 0.3s ease;

  @media (max-width: ${BREAKPOINT}) {
    width: ${SIDEBAR_WIDTH_EXPANDED};
    min-width: ${SIDEBAR_WIDTH_EXPANDED};
    transform: ${({ $isOpen }) =>
      $isOpen ? "translateX(0)" : "translateX(-100%)"};
  }
`;

export const LogoSection = styled.div<{ $isCollapsed: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $isCollapsed }) =>
    $isCollapsed ? "center" : "flex-start"};
  gap: 12px;
  padding: ${({ $isCollapsed }) =>
    $isCollapsed ? "28px 12px 24px" : "28px 24px 24px"};
  border-bottom: 1px solid ${colors.shadow};
  margin-bottom: 16px;
`;

export const CollapseToggle = styled.button`
  position: absolute;
  top: 36px;
  right: -13px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: ${colors.white};
  border: 1px solid ${colors.gray200};
  color: ${colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  box-shadow: 0 2px 6px ${colors.shadowHover};
  transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
  z-index: 101;

  &:hover {
    background: ${colors.primary};
    color: ${colors.white};
  }

  @media (max-width: ${BREAKPOINT}) {
    display: none;
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  flex: 1;
  overflow-y: auto;
`;

export const BottomNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 14px 22px;
  border-top: 1px solid ${colors.shadow};
`;

const collapsedItemStyles = css`
  justify-content: center;
  padding: 14px 0;
  gap: 0;
`;

export const NavItem = styled(NavLink)<{ $isCollapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textLight};
  text-decoration: none;
  transition: background 0.18s ease, color 0.18s ease;
  white-space: nowrap;
  overflow: hidden;

  ${({ $isCollapsed }) => $isCollapsed && collapsedItemStyles};

  svg {
    width: 22px;
    height: 22px;
    flex-shrink: 0;
  }

  &:hover {
    background: ${colors.shadow};
    color: ${colors.white};
  }

  &.active {
    background: ${colors.primary};
    color: ${colors.white};
    font-weight: ${typography.fontWeight.semibold};
  }
`;

export const NavLabel = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
`;
