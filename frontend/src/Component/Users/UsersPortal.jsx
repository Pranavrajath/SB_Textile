import { Link, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";

const pageClass =
  "min-h-screen bg-[#fff8ec] px-4 py-6 text-[#362019] sm:px-6 sm:py-10 lg:px-8 lg:py-12";

function UserDashboard({ account }) {
  const displayName = account.name?.trim();

  return (
    <main className={pageClass}>
      <section
        aria-labelledby="account-heading"
        className="mx-auto w-full max-w-4xl rounded-2xl border border-[#e4cbbb] bg-white p-4 shadow-sm min-[360px]:p-6 sm:rounded-3xl sm:p-8"
      >
        <h1
          id="account-heading"
          className="font-serif text-2xl font-bold leading-tight sm:text-3xl"
        >
          My account
        </h1>

        <div className="mt-4 rounded-xl bg-[#fff8ec] p-3 [overflow-wrap:anywhere] sm:p-4">
          {displayName && (
            <p className="font-semibold">Welcome, {displayName}.</p>
          )}
          <p className="text-sm leading-6 text-[#674539]">{account.email}</p>
        </div>

        <Link
          to="/products"
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#842849] px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] sm:mt-6 sm:w-auto"
        >
          Browse products
        </Link>
      </section>
    </main>
  );
}

export default function UsersPortal() {
  const { account, loading, sessionError } = useAuth();

  if (loading || sessionError) {
    return (
      <main className={pageClass}>
        <div className="mx-auto w-full max-w-4xl">
          {loading ? (
            <p role="status" className="rounded-xl bg-white p-4 text-[#674539]">
              Checking your session…
            </p>
          ) : (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 [overflow-wrap:anywhere]"
            >
              {sessionError}
            </p>
          )}
        </div>
      </main>
    );
  }

  if (!account) return <Navigate to="/login" replace />;
  if (account.role !== "user") return <Navigate to="/" replace />;

  return (
    <Routes>
      <Route index element={<UserDashboard account={account} />} />
      <Route path="*" element={<Navigate to="/user" replace />} />
    </Routes>
  );
}