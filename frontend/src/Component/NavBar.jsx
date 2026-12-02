import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
import { useCart } from "../Context/CartContext.jsx";

const linkBase =
  "inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border px-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4";

const navLinkClass = ({ isActive }) =>
  `${linkBase} border-[#842849] focus-visible:outline-[#842849] ${
    isActive ? "bg-[#842849] text-white" : "text-[#842849] hover:bg-[#f8ded8]"
  }`;

const cartLinkClass = ({ isActive }) =>
  `${linkBase} gap-1.5 focus-visible:outline-[#315d28] ${
    isActive
      ? "border-[#315d28] bg-[#315d28] text-white"
      : "border-[#a9c790] bg-[#f2f9e9] text-[#315d28] hover:bg-[#e4f2d8]"
  }`;

export default function Navbar() {
  const { account, loading, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      setLogoutError("Could not log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4cbbb] bg-[#fff8ec]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-3 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:px-6 sm:py-3 lg:px-8">
        <Link
          to="/"
          className="inline-flex min-h-11 w-fit max-w-full items-center gap-2.5 rounded-lg font-serif text-lg font-bold leading-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] sm:gap-3 sm:text-xl"
        >
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-[#842849] text-xl text-white sm:size-10"
          >
            ✿
          </span>
          <span>Sri Basava Textiles</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>

          {!loading &&
            (account ? (
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className={`${linkBase} border-[#842849] text-[#842849] enabled:hover:bg-[#f8ded8] focus-visible:outline-[#842849] disabled:cursor-wait disabled:opacity-60`}
              >
                {loggingOut ? "Logging out…" : "Log out"}
              </button>
            ) : (
              <NavLink to="/login" className={navLinkClass}>
                Log in
              </NavLink>
            ))}

          {account?.role === "user" && (
            <NavLink
              to="/cart"
              aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
              className={cartLinkClass}
            >
              Cart
              <span
                aria-hidden="true"
                className="rounded-full bg-white px-1.5 py-0.5 text-xs font-bold tabular-nums text-[#315d28]"
              >
                {count}
              </span>
            </NavLink>
          )}
        </nav>
        {account && logoutError && (
          <p role="alert" className="w-full text-sm text-red-700">
            {logoutError}
          </p>
        )}
      </div>
    </header>
  );
}
