import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

const pageClass =
  "mx-auto w-full max-w-4xl px-4 py-8 text-[#362019] sm:px-6 sm:py-12 lg:px-8";

export default function RequireAdmin({ children }) {
  const { account, loading, sessionError } = useAuth();

  if (loading) {
    return (
      <main className={pageClass}>
        <p role="status" className="text-sm text-[#674539] sm:text-base">
          Checking your session…
        </p>
      </main>
    );
  }

  if (sessionError) {
    return (
      <main className={pageClass}>
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 [overflow-wrap:anywhere] sm:text-base"
        >
          {sessionError}
        </p>
      </main>
    );
  }

  if (account?.role !== "admin") {
    return (
      <main className={pageClass}>
        <section
          aria-labelledby="admin-not-found"
          className="rounded-2xl border border-[#e4cbbb] bg-[#fff8ec] p-5 sm:rounded-3xl sm:p-8"
        >
          <h1
            id="admin-not-found"
            className="font-serif text-2xl font-bold leading-tight sm:text-3xl"
          >
            404 — Page not found
          </h1>

          <Link
            to="/"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#842849] px-5 py-2 text-sm font-semibold text-white hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] sm:w-auto"
          >
            Back to home
          </Link>
        </section>
      </main>
    );
  }

  return children;
}