import {useState, type ReactNode} from "react";
import {adminApi} from "../services/api";
import type {AdminLoginInput} from "../types";
import {AuthContext} from "./authContextDef";

// Initialize auth state from localStorage synchronously
function getInitialAuthState() {
  const token = localStorage.getItem("adminToken");
  const email = localStorage.getItem("adminEmail");
  return {
    isAuthenticated: !!(token && email),
    adminEmail: email,
  };
}

export default function AuthProvider({children}: {children: ReactNode}) {
  const initialState = getInitialAuthState();
  const [isAuthenticated, setIsAuthenticated] = useState(
    initialState.isAuthenticated,
  );
  const [adminEmail, setAdminEmail] = useState<string | null>(
    initialState.adminEmail,
  );
  const [isLoading] = useState(false);

  const login = async (credentials: AdminLoginInput) => {
    const response = await adminApi.login(credentials);
    localStorage.setItem("adminToken", response.token);
    localStorage.setItem("adminEmail", response.email);
    setIsAuthenticated(true);
    setAdminEmail(response.email);
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    setIsAuthenticated(false);
    setAdminEmail(null);
  };

  return (
    <AuthContext.Provider
      value={{isAuthenticated, adminEmail, login, logout, isLoading}}
    >
      {children}
    </AuthContext.Provider>
  );
}
