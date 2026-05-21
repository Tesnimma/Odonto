import styled from "styled-components";
import colors from "../../config/constants/colors";
import typography from "../../config/constants/typography";
import {
  SIDEBAR_WIDTH_EXPANDED,
  SIDEBAR_WIDTH_COLLAPSED,
} from "./components/Sidebar/Sidebar.styles";

const BREAKPOINT = "768px";

export const ShellWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${colors.bgMain};
  font-family: ${typography.fontFamily.primary};
`;

export const MainArea = styled.div<{ $isCollapsed: boolean }>`
  flex: 1;
  margin-left: ${({ $isCollapsed }) =>
    $isCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED};
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  transition: margin-left 0.25s ease;

  @media (max-width: ${BREAKPOINT}) {
    margin-left: 0;
  }
`;

export const PageContent = styled.main`
  flex: 1;
  padding: 36px;
  background-color: ${colors.bgMain};

  @media (max-width: ${BREAKPOINT}) {
    padding: 20px 16px;
  }
`;

export const Overlay = styled.div<{ $isOpen: boolean }>`
  display: none;

  @media (max-width: ${BREAKPOINT}) {
    display: ${({ $isOpen }) => ($isOpen ? "block" : "none")};
    position: fixed;
    inset: 0;
    background: ${colors.overlay};
    z-index: 99;
  }
`;

export const MenuButton = styled.button`
  display: none;

  @media (max-width: ${BREAKPOINT}) {
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    cursor: pointer;
  }
`;