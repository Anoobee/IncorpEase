import {Navigate, Outlet} from "react-router-dom";
import {useAuth} from "../hooks/useAuth";
import Loading from "./ui/Loading";

export default function AdminRouter() {
  const {isAuthenticated, isLoading} = useAuth();

  if (isLoading) {
    return <Loading fullScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
