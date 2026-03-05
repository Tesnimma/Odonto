import type { ReactNode } from "react";
import {
  SidebarWrapper,
  LogoSection,
  Nav,
  NavItem,
} from "./Sidebar.styles";
import Logo from "../../../../components/Logo/Logo";
interface NavItemConfig {
  label: string;
  path: string;
  icon: ReactNode;
}

interface SidebarProps {
  navItems: NavItemConfig[];
}


function Sidebar({ navItems }: SidebarProps) {
  return (
    <SidebarWrapper>
      <LogoSection>
        <Logo />
      </LogoSection>

      <Nav>
        {navItems.map(({ label, path, icon }) => (
          <NavItem key={path} to={path} end={path === "dashboard"}>
            {icon}
            {label}
          </NavItem>
        ))}
      </Nav>
    </SidebarWrapper>
  );
}

export default Sidebar;