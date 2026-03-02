export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    role: 'dentist' | 'assistant';
}

export interface RegisterData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    password_confirmation: string;
    role: 'dentist' | 'assistant';
}

export interface LoginData {
    email: string;
    password: string;
    rememberMe?: boolean;
}

export interface AuthResponse {
    message: string;
    user: User;
    access_token: string;
    token_type: string;
}