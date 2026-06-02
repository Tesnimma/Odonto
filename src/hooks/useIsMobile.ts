import { useSyncExternalStore } from "react";
import { breakpoints } from "../config/constants/breakpoints";

/**
 * Tracks whether the viewport is at or below the shared mobile breakpoint, so
 * components can switch layouts (not just shrink) at runtime — e.g. defaulting
 * the appointments calendar to day view on phones. Backed by
 * `useSyncExternalStore` over `matchMedia`: it stays in sync without a synchronous
 * setState-in-effect, and is SSR-safe (assumes desktop on the server).
 */
const QUERY = `(max-width: ${breakpoints.mobile})`;

function subscribe(onChange: () => void): () => void {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

export default function useIsMobile(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
