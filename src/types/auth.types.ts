export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: "dentist" | "assistant";
}

export interface AssistantRegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  password_confirmation?: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  password_confirmation: string;
  role: "dentist" | "assistant";
  assistant?: AssistantRegistrationData;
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

export interface AssistantCreateResponse {
  status: boolean;
  message: string;
  data: {
    user: User;
  };
}
export type AssistantRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};
