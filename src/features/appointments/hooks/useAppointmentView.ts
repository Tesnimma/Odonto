import { useMemo, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { STORAGE_KEYS } from "../../../config/constants/storageKeys";

export type AppointmentView = "day" | "week" | "month" | "list";

const DEFAULT_VIEW: AppointmentView = "week";
const ALLOWED_VIEWS: AppointmentView[] = ["day", "week", "month", "list"];

function isAppointmentView(value: string | null): value is AppointmentView {
  return value !== null && (ALLOWED_VIEWS as string[]).includes(value);
}

function readStoredView(userId: number | null): AppointmentView {
  if (userId === null || typeof window === "undefined") {
    return DEFAULT_VIEW;
  }

  const stored = window.localStorage.getItem(
    STORAGE_KEYS.APPOINTMENT_VIEW(userId),
  );
  return isAppointmentView(stored) ? stored : DEFAULT_VIEW;
}

/**
 * Remembers the appointments page view (day/week/month/list) per user. The
 * preference is scoped to a user-specific localStorage key resolved only once
 * the user is known from AuthContext, so two accounts on the same browser never
 * share a view. Falls back to week when nothing is stored yet.
 */
export default function useAppointmentView() {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  // The persisted value is read during render and keyed by user, so switching
  // accounts (or logging out, when id is null) re-resolves to the new account's
  // stored view without leaking the previous one.
  const storedView = useMemo(() => readStoredView(userId), [userId]);

  // The in-session selection is tagged with the user it belongs to; it only
  // wins while that same user is active, otherwise the stored value applies.
  const [override, setOverride] = useState<{
    userId: number | null;
    view: AppointmentView;
  } | null>(null);

  const view =
    override && override.userId === userId ? override.view : storedView;

  const setView = (next: AppointmentView) => {
    setOverride({ userId, view: next });
    if (userId !== null && typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEYS.APPOINTMENT_VIEW(userId), next);
    }
  };

  return { view, setView };
}
