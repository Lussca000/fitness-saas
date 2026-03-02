// src/auth/ProtectedRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./useAuth";

export function ProtectedRoute() {
  const { token, loading } = useAuth();

  if (loading) return <div style={{ padding: 24 }}>Carregando...</div>;
  if (!token) return <Navigate to="/login" replace />;

  return <Outlet />;
}
