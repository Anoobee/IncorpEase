import {Link, useLocation} from "react-router-dom";
import {Building2, LayoutDashboard, LogOut} from "lucide-react";
import {useAuth} from "../../hooks/useAuth";
import Button from "../ui/Button";

export default function Header() {
  const location = useLocation();
  const {isAuthenticated, logout} = useAuth();

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <header className="bg-white border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/incorporate"
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 transition-colors"
          >
            <Building2 className="w-7 h-7" />
            <span className="text-xl font-semibold">IncorpEase</span>
          </Link>

          <nav className="flex items-center gap-3">
            <Link
              to="/incorporate"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname.startsWith("/incorporate")
                  ? "bg-sky-50 text-sky-600"
                  : "text-gray-600 hover:text-sky-600 hover:bg-sky-50/50"
              }`}
            >
              Incorporate
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/admin"
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isAdmin
                      ? "bg-sky-50 text-sky-600"
                      : "text-gray-600 hover:text-sky-600 hover:bg-sky-50/50"
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="flex items-center gap-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/admin/login">
                <Button variant="outline" size="sm">
                  Admin Login
                </Button>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
