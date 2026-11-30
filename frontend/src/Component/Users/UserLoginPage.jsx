import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

const inputClass =
  "mt-2 block w-full rounded-xl border border-[#e4cbbb] bg-[#fff8ec] px-4 py-3 focus-visible:outline-2 focus-visible:outline-[#842849]";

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
          : requestError.message || "Could not sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={submitting}
      className="mt-6 space-y-4"
    >
      <label className="block text-sm font-semibold">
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

      <label className="block text-sm font-semibold">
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
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || submitting}
        className="w-full rounded-full bg-[#842849] px-5 py-3 font-semibold text-white hover:bg-[#651a36] disabled:opacity-50"
      >
        {submitting ? "Signing in…" : buttonLabel}
      </button>
    </form>
  );
}

const UserLoginPage = ({ submitting, setSubmitting }) => {
  return (
    <LoginForm
      role="user"
      redirectTo="/products"
      buttonLabel="Log in as customer"
      submitting={submitting}
      setSubmitting={setSubmitting}
    />
  );
};

export default UserLoginPage;