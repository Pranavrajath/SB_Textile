import { Link, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";

function UserDashboard({ account }) {
  return (
    <main className="min-h-screen bg-[#fff8ec] px-5 py-10 text-[#362019]">
      <div className="mx-auto max-w-4xl rounded-3xl border border-[#e4cbbb] bg-white p-6 sm:p-8">
        <h1 className="font-serif text-3xl font-bold">My account</h1>

        <p className="mt-3">
          Welcome, {account.name || account.email}.
        </p>

        <p className="mt-1 text-sm text-[#674539]">{account.email}</p>

        <Link
          to="/products"
          className="mt-6 inline-flex rounded-full bg-[#842849] px-5 py-2.5 font-semibold text-white hover:bg-[#651a36]"
        >
          Browse products
        </Link>
      </div>
    </main>
  );
}

const UsersPortal = () => {
  const { account, loading, sessionError } = useAuth();

  if (loading) {
    return <p role="status" className="p-6">Checking your session…</p>;
  }

  if (sessionError) {
    return <p role="alert" className="p-6 text-red-700">{sessionError}</p>;
  }

  if (!account) return <Navigate to="/login" replace />;
  if (account.role !== "user") return <Navigate to="/" replace />;

  return (
    <Routes>
      <Route index element={<UserDashboard account={account} />} />
      <Route path="*" element={<Navigate to="/user" replace />} />
    </Routes>
  );
};

export default UsersPortal;