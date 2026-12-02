import { useState } from "react";
import { Link } from "react-router-dom";
import AdminLoginPage from "./Admin/AdminLoginPage.jsx";
import UserLoginPage from "./Users/UserLoginPage.jsx";

const roles = [
  { value: "user", label: "Customer" },
  { value: "admin", label: "Admin" },
];

export default function LoginPage() {
  const [role, setRole] = useState("user");
  const [submitting, setSubmitting] = useState(false);

  const isCustomer = role === "user";
  const LoginForm = isCustomer ? UserLoginPage : AdminLoginPage;

  return (
    <main className="min-h-screen bg-[#fff8ec] px-4 pb-10 pt-6 text-[#362019] sm:px-6 sm:pb-16 sm:pt-12 lg:pt-16">
      <div className="mx-auto w-full max-w-md">
        <section
          aria-labelledby="login-heading"
          className="min-w-0 rounded-2xl border border-[#e4cbbb] bg-white p-4 shadow-sm min-[360px]:p-6 sm:rounded-3xl sm:p-8"
        >
          <h1
            id="login-heading"
            className="font-serif text-3xl font-bold leading-tight sm:text-4xl"
          >
            Log in
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#674539]">
            Choose the account you want to sign in to.
          </p>

          <div
            role="group"
            aria-label="Account type"
            className="mt-5 grid grid-cols-2 gap-1 rounded-2xl bg-[#f8ded8] p-1 sm:mt-6"
          >
            {roles.map(({ value, label }) => {
              const isSelected = role === value;

              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isSelected}
                  disabled={submitting}
                  onClick={() => setRole(value)}
                  className={`min-h-11 min-w-0 rounded-xl px-2 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] disabled:cursor-wait sm:px-4 sm:text-base ${
                    isSelected
                      ? "bg-[#842849] text-white"
                      : "text-[#842849] enabled:hover:bg-[#fff8ec]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="min-w-0 max-sm:[&_input]:text-base">
            <LoginForm
              submitting={submitting}
              setSubmitting={setSubmitting}
            />
          </div>

          {isCustomer && (
            <p className="mt-5 border-t border-[#f0dfd4] pt-3 text-center text-sm text-[#674539]">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="inline-flex min-h-11 items-center rounded-md px-1 font-semibold text-[#842849] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
              >
                Sign up
              </Link>
            </p>
          )}
        </section>
      </div>
    </main>
  );
}