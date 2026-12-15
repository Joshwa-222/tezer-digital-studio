import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, isAdmin, loading, configured } = useAuth();
  const location = useLocation();

  if (!configured) {
    return <div className="page-shell container narrow-page"><div className="notice-panel"><h3>Firebase setup required</h3><p>Add your Firebase Web App configuration to the local .env file before using protected pages.</p></div></div>;
  }
  if (loading) return <div className="page-shell container"><p className="auth-loading">Checking your session…</p></div>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (adminOnly && !isAdmin) return <Navigate to="/portal" replace state={{ denied: true }} />;
  return children;
}