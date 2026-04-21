import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import type { User, RegisterData, LoginData } from "../types/auth.types";
import { STORAGE_KEYS } from "../config/constants/storageKeys";
import {
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useGetUserQuery,
} from "../redux/api/authApi";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (userData: RegisterData) => Promise<User>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [initialized, setInitialized] = useState(false);

  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

  const { data: userData, isLoading } = useGetUserQuery(undefined, {
    skip: !token,
  });

  const [loginMutation] = useLoginMutation();
  const [logoutMutation] = useLogoutMutation();
  const [registerMutation] = useRegisterMutation();

  useEffect(() => {
    if (!isLoading) {
      if (userData) {
        setUser(userData as User);
      }
      setInitialized(true);
    }
  }, [userData, isLoading]);

  const login = async (data: LoginData) => {
    const response = await loginMutation(data).unwrap();
    localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.access_token);
    setUser(response.data.user);
  };

  const register = async (userData: RegisterData) => {
    const response = await registerMutation(userData).unwrap();
    localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.access_token);
    setUser(response.data.user);
    return response.data.user;
  };

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch {
    }
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, loading: !initialized }}
    >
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
