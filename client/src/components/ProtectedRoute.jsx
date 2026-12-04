import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "../store/authStore";

const ProtectedRoute = () => {
  const token = useAuthStore((s) => s.token);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
