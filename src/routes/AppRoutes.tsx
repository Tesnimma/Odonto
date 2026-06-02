import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../features/auth/components/login/Login";
import Register from "../features/auth/components/register/Register";
import ForgotPassword from "../features/auth/components/forgot-password/ForgotPassword";
import ResetPassword from "../features/auth/components/reset-password/ResetPassword";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import DashboardFeature from "../features/dashboard/DashboardFeature";
import PatientsPage from "../pages/Patients/PatientsPage";
import AppointmentsPage from "../pages/Appointments/AppointmentsPage";

import SettingsPage from "../pages/Settings/SettingsPage";
import ForbiddenPage from "../pages/Forbidden/ForbiddenPage";
import ProtectedRoute from "./ProtectedRoute";
import { ROUTES, DASHBOARD_ROUTES } from "../config/constants/routes";

const AppRoutes = () => (
  <Routes>
    {/* ── Public ── */}
    <Route path={ROUTES.LOGIN} element={<Login />} />
    <Route path={ROUTES.REGISTER} element={<Register />} />
    <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
    <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />

    {/* ── Access denied ── */}
    <Route path={ROUTES.FORBIDDEN} element={<ForbiddenPage />} />

    <Route
      path={`${ROUTES.DASHBOARD}/*`}
      element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      }
    >
      <Route
        index
        element={<Navigate to={DASHBOARD_ROUTES.APPOINTMENTS} replace />}
      />

      <Route path={DASHBOARD_ROUTES.HOME} element={<DashboardFeature />} />
      <Route path={DASHBOARD_ROUTES.PATIENTS} element={<PatientsPage />} />
      <Route
        path={DASHBOARD_ROUTES.APPOINTMENTS}
        element={<AppointmentsPage />}
      />
      <Route path={DASHBOARD_ROUTES.SETTINGS} element={<SettingsPage />} />
    </Route>

    <Route path="/" element={<Navigate to={ROUTES.LOGIN} />} />
  </Routes>
);

export default AppRoutes;
