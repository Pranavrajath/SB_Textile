import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

const RequireAdmin = ({ children }) => {
  const { account, loading, sessionError } = useAuth();

  if (loading) {
    return <p role="status" className="p-6">Checking your session…</p>;
  }

  if (sessionError) {
    return <p role="alert" className="p-6 text-red-700">{sessionError}</p>;
  }

  if (!account) return <Navigate to="/login" replace />;
  if (account.role !== "admin") return <Navigate to="/products" replace />;

  return children;
};

export default RequireAdmin;