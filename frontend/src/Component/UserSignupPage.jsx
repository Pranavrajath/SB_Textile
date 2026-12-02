import { useState } from "react";
import { Link } from "react-router-dom";
import { apiUrl } from "../apiUrl.js";

const inputClass =
  "mt-1.5 block min-h-11 w-full min-w-0 rounded-xl border border-[#e4cbbb] bg-[#fff8ec] px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] sm:px-4";

export default function UserSignupPage() {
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
      const responseMessage = data?.message;

      if (!response.ok || typeof responseMessage !== "string") {
        setError(
          typeof responseMessage === "string" && responseMessage
            ? responseMessage
            : "Could not complete signup. Please try again.",
        );
        return;
      }

      form.reset();
      setMessage(responseMessage);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#fff8ec] px-4 pb-10 pt-6 text-[#362019] sm:px-6 sm:pb-16 sm:pt-12 lg:pt-16">
      <section
        aria-labelledby="signup-heading"
        className="mx-auto w-full max-w-xl rounded-2xl border border-[#e4cbbb] bg-white p-4 shadow-sm min-[360px]:p-6 sm:rounded-3xl sm:p-8"
      >
        <h1
          id="signup-heading"
          className="font-serif text-3xl font-bold leading-tight sm:text-4xl"
        >
          Create a customer account
        </h1>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 sm:mt-6">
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block min-w-0 text-sm font-semibold">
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

            <p
              id="password-hint"
              className="text-sm leading-5 text-[#674539] sm:col-span-2 sm:row-start-2"
            >
              Use 8–20 characters, including uppercase and lowercase letters,
              numbers, and special characters.
            </p>

            <label className="block min-w-0 text-sm font-semibold sm:col-start-2 sm:row-start-1">
              Confirm password
              <input
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                maxLength={20}
                required
                className={inputClass}
              />
            </label>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-sm text-red-800 [overflow-wrap:anywhere]"
            >
              {error}
            </p>
          )}

          {message && (
            <p
              role="status"
              className="rounded-xl bg-green-50 p-3 text-sm text-green-800 [overflow-wrap:anywhere]"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="min-h-11 w-full rounded-full bg-[#842849] px-5 py-3 font-semibold text-white transition-colors enabled:hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Creating account…" : "Sign up"}
          </button>
        </form>

        <p className="mt-5 border-t border-[#f0dfd4] pt-2 text-center text-sm text-[#674539]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="inline-flex min-h-11 items-center rounded-md px-1 font-semibold text-[#842849] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
          >
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}