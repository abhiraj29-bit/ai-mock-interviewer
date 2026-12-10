import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isTokenExpired, useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { auth, logout } = useAuth();
  const location = useLocation();
  const expired = !auth?.token || isTokenExpired(auth.token);

  useEffect(() => {
    if (auth?.token && expired) {
      logout();
    }
  }, [auth?.token, expired, logout]);

  if (expired) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

