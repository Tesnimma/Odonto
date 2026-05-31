import type { PlanKey } from "./billing.types";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: "dentist" | "assistant";
  dentist_id: number | null;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  password_confirmation: string;
  plan: PlanKey;
}

// Registration redirects to the Konnect hosted checkout instead of creating a
// session up front; the account + JWT are only issued after payment succeeds.
export interface RegisterRedirectResponse {
  url: string;
}

export interface LoginData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface UpdateProfileData {
  firstName: string;
  lastName: string;
  email: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface AuthResponse {
  status: boolean;
  message: string;
  data: {
    user: User;
    access_token: string;
    token_type: string;
    expires_in: number;
  };
}
