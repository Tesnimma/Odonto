import { Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ScanLine,
  FileSearch,
  FileText,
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
import { useState } from "react";

const BASE = ROUTES.DASHBOARD;

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const NAV_ITEMS = [
    {
      label: t("dashboard.dashboard"),
      path: `${BASE}/${DASHBOARD_ROUTES.HOME}`,
      icon: <LayoutDashboard size={18} />,
    },
    {
      label: t("dashboard.patients"),
      path: `${BASE}/${DASHBOARD_ROUTES.PATIENTS}`,
      icon: <Users size={18} />,
    },
    {
      label: t("dashboard.appointments"),
      path: `${BASE}/${DASHBOARD_ROUTES.APPOINTMENTS}`,
      icon: <CalendarDays size={18} />,
    },
    {
      label: t("dashboard.radiographs"),
      path: `${BASE}/${DASHBOARD_ROUTES.RADIOGRAPHS}`,
      icon: <ScanLine size={18} />,
    },
    {
      label: t("dashboard.diagnoses"),
      path: `${BASE}/${DASHBOARD_ROUTES.DIAGNOSES}`,
      icon: <FileSearch size={18} />,
    },
    {
      label: t("dashboard.reports"),
      path: `${BASE}/${DASHBOARD_ROUTES.REPORTS}`,
      icon: <FileText size={18} />,
    },
    {
      label: t("dashboard.analytics"),
      path: `${BASE}/${DASHBOARD_ROUTES.ANALYTICS}`,
      icon: <BarChart2 size={18} />,
    },
    {
      label: t("dashboard.settings"),
      path: `${BASE}/${DASHBOARD_ROUTES.SETTINGS}`,
      icon: <Settings size={18} />,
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
        onClose={() => setSidebarOpen(false)}
      />

      <MainArea>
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
