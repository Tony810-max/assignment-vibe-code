import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ErrorMessage, Loading } from "./Feedback";

export default function ProtectedRoute({ admin = false }) {
  const { user, loading, error, refresh } = useAuth();
  const location = useLocation();
  if (loading) return <Loading />;
  if (error)
    return (
      <div className="container page">
        <ErrorMessage message={error} retry={refresh} />
      </div>
    );
  if (!user)
    return (
      <Navigate
        to={admin ? "/admin/login" : "/login"}
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  if (admin && user.role !== "admin") return <Navigate to="/" replace />;
  return <Outlet />;
}
