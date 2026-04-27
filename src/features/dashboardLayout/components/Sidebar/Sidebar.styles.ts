import styled from "styled-components";
import { NavLink } from "react-router-dom";
import colors from "../../../../config/constants/colors";
import typography from "../../../../config/constants/typography";

const BREAKPOINT = "768px";

export const SidebarWrapper = styled.aside<{ $isOpen: boolean }>`
  width: 260px;
  min-width: 260px;
  background: ${colors.primaryDark};
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 100;
  box-shadow: ${colors.shadow};
  transition: transform 0.3s ease;

  @media (max-width: ${BREAKPOINT}) {
    transform: ${({ $isOpen }) => ($isOpen ? "translateX(0)" : "translateX(-100%)")};
  }
`;

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 28px 24px 24px;
  border-bottom: 1px solid ${colors.shadow};
  margin-bottom: 12px;
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px;
  flex: 1;
`;

export const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 16px;
  border-radius: 10px;
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.medium};
  font-family: ${typography.fontFamily.primary};
  color: ${colors.textLight};
  text-decoration: none;
  transition: all 0.18s ease;

  svg {
    width: 18px;
    height: 18px;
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