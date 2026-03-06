import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import api from "../api/axios";
import type { User, RegisterData, LoginData } from "../types/auth.types";
import { STORAGE_KEYS } from "../config/constants/storageKeys";
import { ENDPOINTS } from "../config/constants/endpoints";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: LoginData) => Promise<any>;
  register: (userData: RegisterData) => Promise<any>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (token) {
        try {
          const response = await api.get(ENDPOINTS.USER.GET);
          setUser(response.data);
        } catch (error) {
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
          setUser(null);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (data: LoginData) => {
    const response = await api.post(ENDPOINTS.AUTH.LOGIN, data);

    const token = response.data.data.access_token;
    const user = response.data.data.user;

    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    setUser(user);
  };

  const register = async (userData: RegisterData): Promise<any> => {
    const response = await api.post(ENDPOINTS.AUTH.REGISTER, userData);
    localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.access_token);
    setUser(response.data.user);
    return response.data;
  };

  const logout = async () => {
    try {
      await api.post(ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error("Logout error:", error);
    }
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
