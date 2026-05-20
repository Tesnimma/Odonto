import { Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  BarChart2,
  Settings,
} from "lucide-react";

import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import {
  ShellWrapper,
  MainArea,
  PageContent,
  Overlay,
} from "./DashboardLayout.styles";
import { useAuth } from "../../context/AuthContext";
import { ROUTES, DASHBOARD_ROUTES } from "../../config/constants/routes";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

const BASE = ROUTES.DASHBOARD;
const SIDEBAR_COLLAPSED_STORAGE_KEY = "sidebar-collapsed";

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) === "true";
  });

  useEffect(() => {
    window.localStorage.setItem(
      SIDEBAR_COLLAPSED_STORAGE_KEY,
      String(sidebarCollapsed),
    );
  }, [sidebarCollapsed]);

  const NAV_ITEMS = [
    {
      label: t("dashboard.dashboard"),
      path: `${BASE}/${DASHBOARD_ROUTES.HOME}`,
      icon: <LayoutDashboard size={22} />,
    },
    {
      label: t("dashboard.patients"),
      path: `${BASE}/${DASHBOARD_ROUTES.PATIENTS}`,
      icon: <Users size={22} />,
    },
    {
      label: t("dashboard.appointments"),
      path: `${BASE}/${DASHBOARD_ROUTES.APPOINTMENTS}`,
      icon: <CalendarDays size={22} />,
    },
    {
      label: t("dashboard.analytics"),
      path: `${BASE}/${DASHBOARD_ROUTES.ANALYTICS}`,
      icon: <BarChart2 size={18} />,
    },
    {
      label: t("dashboard.settings"),
      path: `${BASE}/${DASHBOARD_ROUTES.SETTINGS}`,
      icon: <Settings size={22} />,
    },
  ];

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <ShellWrapper>
      <Overlay $isOpen={sidebarOpen} onClick={() => setSidebarOpen(false)} />

      <Sidebar
        navItems={NAV_ITEMS}
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      <MainArea $isCollapsed={sidebarCollapsed}>
        <Header
          firstName={user?.firstName}
          lastName={user?.lastName}
          role={user?.role}
          onLogout={handleLogout}
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
        />
        <PageContent>
          <Outlet />
        </PageContent>
      </MainArea>
    </ShellWrapper>
  );
}

export default DashboardLayout;
