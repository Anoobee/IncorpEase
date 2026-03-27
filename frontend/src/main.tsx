import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import AuthProvider from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import AdminRouter from "./components/AdminRouter";
import IncorporatePage from "./pages/IncorporatePage";
import ShareholdersPage from "./pages/ShareholdersPage";
import CompletePage from "./pages/CompletePage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminCompanyDetailPage from "./pages/AdminCompanyDetailPage";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/incorporate" replace />,
      },
      {
        path: "incorporate",
        element: <IncorporatePage />,
      },
      {
        path: "incorporate/:id",
        element: <IncorporatePage />,
      },
      {
        path: "incorporate/:id/shareholders",
        element: <ShareholdersPage />,
      },
      {
        path: "incorporate/:id/complete",
        element: <CompletePage />,
      },
      {
        path: "admin/login",
        element: <AdminLoginPage />,
      },
      {
        path: "admin",
        element: <AdminRouter />,
        children: [
          {
            index: true,
            element: <AdminDashboardPage />,
          },
          {
            path: "companies/:id",
            element: <AdminCompanyDetailPage />,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);
