import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useRole, type UserRole } from "../hooks/useRole";
import { ROUTES } from "../config/constants/routes";

interface RoleGuardProps {
  allow: UserRole[];
  children: ReactNode;
}


function RoleGuard({ allow, children }: RoleGuardProps) {
  const { role } = useRole();

  if (role && !allow.includes(role)) {
    return <Navigate to={ROUTES.FORBIDDEN} replace />;
  }

  return <>{children}</>;
}

export default RoleGuard;
