import type { User } from "./auth.types";

export type PlanKey = "monthly" | "yearly";

export interface Plan {
  key: PlanKey;
  label: string;
  amount: number; // in millimes (1 TND = 1000 millimes)
  months: number;
}

export interface SubscriptionStatus {
  active: boolean;
  ends_at: string | null;
}

export interface CheckoutResponse {
  url: string;
}

export interface VerifyRenewalResponse {
  active: boolean;
  ends_at: string | null;
}

export type VerifyRegistrationResponse =
  | { token: string; user: User }
  | { status: "pending" | "failed" };
