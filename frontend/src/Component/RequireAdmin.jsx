import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

const RequireAdmin = ({ children }) => {
  const { account, loading, sessionError } = useAuth();

  if (loading) {
    return <p role="status" className="p-6">Checking your session…</p>;
  }

  if (sessionError) {
    return <p role="alert" className="p-6 text-red-700">{sessionError}</p>;
  }

  if (account?.role !== "admin") {
    return (
      <main className="mx-auto max-w-4xl px-5 py-12">
        <h1 className="font-serif text-3xl font-bold">404 — Page not found</h1>
        <Link to="/" className="mt-4 inline-block text-[#842849] underline">
          Back to home
        </Link>
      </main>
    );
  }

  return children;
};

export default RequireAdmin;