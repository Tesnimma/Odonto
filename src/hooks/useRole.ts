import { useAuth } from "../context/AuthContext";

export type UserRole = "dentist" | "assistant";

interface RoleInfo {
  role: UserRole | null;
  isDentist: boolean;
  isAssistant: boolean;
}

export function useRole(): RoleInfo {
  const { user } = useAuth();
  const role = user?.role ?? null;

  return {
    role,
    isDentist: role === "dentist",
    isAssistant: role === "assistant",
  };
}

export default useRole;
