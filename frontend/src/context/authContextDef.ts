import {createContext} from "react";
import type {AdminLoginInput} from "../types";

export interface AuthContextType {
  isAuthenticated: boolean;
  adminEmail: string | null;
  login: (credentials: AdminLoginInput) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
