import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";

const inputClass =
  "mt-1.5 block min-h-11 w-full min-w-0 rounded-xl border border-[#e4cbbb] bg-[#fff8ec] px-3 py-2.5 text-base font-normal text-[#362019] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] sm:px-4";

export function LoginForm({
  role,
  redirectTo,
  buttonLabel,
  submitting,
  setSubmitting,
}) {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading || submitting) return;

    const fields = new FormData(event.currentTarget);

    setError("");
    setSubmitting(true);

    try {
      await login(role, {
        email: String(fields.get("email") ?? "").trim(),
        password: String(fields.get("password") ?? ""),
      });

      navigate(redirectTo, { replace: true });
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? "Could not reach the server. Check that Express is running."
          : requestError?.message || "Could not sign in. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={submitting}
      className="mt-5 min-w-0 space-y-4 sm:mt-6"
    >
      <label className="block min-w-0 text-sm font-semibold">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          maxLength={254}
          required
          className={inputClass}
        />
      </label>

      <label className="block min-w-0 text-sm font-semibold">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          maxLength={128}
          required
          className={inputClass}
        />
      </label>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-3 py-2.5 text-sm leading-5 text-red-800 [overflow-wrap:anywhere]"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || submitting}
        className="min-h-11 w-full rounded-full bg-[#842849] px-4 py-2.5 text-sm font-semibold text-white transition-colors enabled:hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] disabled:cursor-wait disabled:opacity-60 sm:text-base"
      >
        {submitting ? "Signing in…" : buttonLabel}
      </button>
    </form>
  );
}

export default function UserLoginPage({ submitting, setSubmitting }) {
  return (
    <LoginForm
      role="user"
      redirectTo="/products"
      buttonLabel="Log in as customer"
      submitting={submitting}
      setSubmitting={setSubmitting}
    />
  );
}