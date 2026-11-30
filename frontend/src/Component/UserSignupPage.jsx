import { useState } from "react";
import { Link } from "react-router-dom";

const apiUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const inputClass =
  "mt-1 block w-full rounded-xl border border-[#e4cbbb] bg-[#fff8ec] px-4 py-3";

const UserSignupPage = () => {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const password = fields.get("password");

    setError("");
    setMessage("");

    if (password !== fields.get("confirmPassword")) {
      setError("Your passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${apiUrl}/api/auth/user/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          email: fields.get("email"),
          password,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || typeof data?.message !== "string") {
        setError(data?.message || "Could not complete signup. Please try again.");
        return;
      }

      form.reset();
      setMessage(data.message);
    } catch {
      setError("Could not reach the server. Check that Express is running.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#fff8ec] px-5 py-10 text-[#362019] sm:py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-[#e4cbbb] bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-serif text-3xl font-bold">Create a customer account</h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-semibold">
            Full name
            <input
              name="name"
              autoComplete="name"
              maxLength={80}
              required
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-semibold">
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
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
              autoComplete="new-password"
              minLength={8}
              maxLength={20}
              aria-describedby="password-hint"
              required
              className={inputClass}
            />
          </label>

          <p id="password-hint" className="text-sm text-[#674539]">
            Use at least 8 characters with the following: uppercase letters, lowercase letters, numbers, and special characters.
          </p>

          <label className="block text-sm font-semibold">
            Confirm password
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              maxLength={128}
              required
              className={inputClass}
            />
          </label>

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {message && (
            <p role="status" className="text-sm text-green-800">{message}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#842849] px-5 py-3 font-semibold text-white hover:bg-[#651a36] disabled:opacity-50"
          >
            {submitting ? "Creating account…" : "Sign up"}
          </button>
        </form>

        <p className="mt-5 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#842849] underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default UserSignupPage;