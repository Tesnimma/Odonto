import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  SidebarWrapper,
  LogoSection,
  Nav,
  NavItem,
  NavLabel,
  BottomNav,
  CollapseToggle,
} from "./Sidebar.styles";
import Logo from "../../../../components/Logo/Logo";

interface NavItemConfig {
  label: string;
  path: string;
  icon: ReactNode;
}

interface SidebarProps {
  navItems: NavItemConfig[];
  bottomNavItems?: NavItemConfig[];
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

function Sidebar({
  navItems,
  bottomNavItems = [],
  isOpen,
  isCollapsed,
  onClose,
  onToggleCollapse,
}: SidebarProps) {
  const renderItem = ({ label, path, icon }: NavItemConfig) => (
    <NavItem
      key={path}
      to={path}
      end={path === "dashboard"}
      onClick={onClose}
      title={isCollapsed ? label : undefined}
      $isCollapsed={isCollapsed}
    >
      {icon}
      {!isCollapsed && <NavLabel>{label}</NavLabel>}
    </NavItem>
  );

  return (
    <SidebarWrapper $isOpen={isOpen} $isCollapsed={isCollapsed}>
      <LogoSection $isCollapsed={isCollapsed}>
        <Logo compact={isCollapsed} />
      </LogoSection>

      <CollapseToggle
        type="button"
        onClick={onToggleCollapse}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </CollapseToggle>

      <Nav>{navItems.map(renderItem)}</Nav>

      {bottomNavItems.length > 0 && (
        <BottomNav>{bottomNavItems.map(renderItem)}</BottomNav>
      )}
    </SidebarWrapper>
  );
}

export default Sidebar;
