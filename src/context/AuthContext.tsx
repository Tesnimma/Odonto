import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import type {
  User,
  RegisterData,
  RegisterRedirectResponse,
  LoginData,
} from "../types/auth.types";
import { STORAGE_KEYS } from "../config/constants/storageKeys";
import {
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useGetUserQuery,
} from "../redux/api/authApi";
import { useAppDispatch } from "../redux/hooks";
import { setAvailabilityUser } from "../redux/slices/availabilitySlice";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: LoginData) => Promise<void>;
  // Registration no longer creates a session — it returns the Konnect checkout
  // URL to redirect to; the session is established later via setSession on return.
  register: (userData: RegisterData) => Promise<RegisterRedirectResponse>;
  setSession: (token: string, user: User) => void;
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

  const dispatch = useAppDispatch();

  const [loginMutation] = useLoginMutation();
  const [logoutMutation] = useLogoutMutation();
  const [registerMutation] = useRegisterMutation();

  useEffect(() => {
    if (!isLoading) {
      if (userData) {
        const resolved = userData as User;
        setUser(resolved);
        localStorage.setItem(STORAGE_KEYS.USER_ROLE, resolved.role);
      }
      setInitialized(true);
    }
  }, [userData, isLoading]);

  // Load availability settings for whichever account is active. Each user's
  // settings live under their own localStorage key, so switching accounts (or
  // logging out, when id is null) never leaks one account's days off into
  // another.
  useEffect(() => {
    dispatch(setAvailabilityUser(user?.id ?? null));
  }, [user?.id, dispatch]);

  const setSession = (token: string, sessionUser: User) => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER_ROLE, sessionUser.role);
    setUser(sessionUser);
  };

  const login = async (data: LoginData) => {
    const response = await loginMutation(data).unwrap();
    setSession(response.data.access_token, response.data.user);
  };

  const register = async (userData: RegisterData) => {
    // Returns the Konnect checkout URL; no session is created until the user
    // returns from payment and setSession is called on /register/success.
    return registerMutation(userData).unwrap();
  };

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch {
    }
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, setSession, logout, loading: !initialized }}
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
