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
import RegisterSuccessPage from "../pages/RegisterSuccess";
import RegisterFailPage from "../pages/RegisterFail";
import SubscribePage from "../pages/Subscribe";
import BillingSuccessPage from "../pages/BillingSuccess";
import BillingFailPage from "../pages/BillingFail";
import BillingLockedPage from "../pages/BillingLocked";
import ProtectedRoute from "./ProtectedRoute";
import { ROUTES, DASHBOARD_ROUTES } from "../config/constants/routes";

const AppRoutes = () => (
  <Routes>
    {/* ── Public ── */}
    <Route path={ROUTES.LOGIN} element={<Login />} />
    <Route path={ROUTES.REGISTER} element={<Register />} />
    <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
    <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />

    {/* ── Registration payment return (public — no token yet) ── */}
    <Route path={ROUTES.REGISTER_SUCCESS} element={<RegisterSuccessPage />} />
    <Route path={ROUTES.REGISTER_FAIL} element={<RegisterFailPage />} />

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
      <Route index element={<Navigate to={DASHBOARD_ROUTES.HOME} replace />} />

      <Route path={DASHBOARD_ROUTES.HOME} element={<DashboardFeature />} />
      <Route path={DASHBOARD_ROUTES.PATIENTS} element={<PatientsPage />} />
      <Route
        path={DASHBOARD_ROUTES.APPOINTMENTS}
        element={<AppointmentsPage />}
      />
      <Route path={DASHBOARD_ROUTES.SETTINGS} element={<SettingsPage />} />
    </Route>

    {/* ── Billing (protected — token exists) ── */}
    <Route
      path={ROUTES.SUBSCRIBE}
      element={
        <ProtectedRoute>
          <SubscribePage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTES.BILLING_SUCCESS}
      element={
        <ProtectedRoute>
          <BillingSuccessPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTES.BILLING_FAIL}
      element={
        <ProtectedRoute>
          <BillingFailPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTES.BILLING_LOCKED}
      element={
        <ProtectedRoute>
          <BillingLockedPage />
        </ProtectedRoute>
      }
    />

    <Route path="/" element={<Navigate to={ROUTES.LOGIN} />} />
  </Routes>
);

export default AppRoutes;
