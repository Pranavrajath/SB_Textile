import { useState } from "react";
import AdminLoginPage from "./Admin/AdminLoginPage.jsx";
import UserLoginPage from "./Users/UserLoginPage.jsx";
import { Link } from "react-router-dom";

const roles = [
  { value: "user", label: "Customer" },
  { value: "admin", label: "Admin" },
];

const LoginPage = () => {
  const [role, setRole] = useState("user");
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="min-h-screen bg-[#fff8ec] text-[#362019]">
      <main className="mx-auto max-w-md px-5 py-12 sm:py-16">
        <div className="rounded-3xl border border-[#e4cbbb] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="font-serif text-3xl font-bold">Log in</h1>
          <p className="mt-2 text-sm text-[#674539]">
            Choose the account you want to sign in to.
          </p>

          <div
            role="group"
            aria-label="Account type"
            className="mt-6 grid grid-cols-2 gap-2 rounded-full bg-[#f8ded8] p-1"
          >
            {roles.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={role === value}
                disabled={submitting}
                onClick={() => setRole(value)}
                className={`rounded-full px-4 py-2 font-semibold transition-colors ${
                  role === value
                    ? "bg-[#842849] text-white"
                    : "text-[#842849] hover:bg-[#fff8ec]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {role === "admin" ? (
            <AdminLoginPage
              submitting={submitting}
              setSubmitting={setSubmitting}
            />
          ) : (
            <UserLoginPage
              submitting={submitting}
              setSubmitting={setSubmitting}
            />
          )}
          {role === "user" && (
            <p className="mt-5 text-center text-sm text-[#674539]">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-[#842849] underline underline-offset-4"
              >
                Sign up
              </Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
