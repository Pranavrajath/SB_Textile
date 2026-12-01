import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
import { useCart } from "../Context/CartContext.jsx";

const navLinkClass = ({ isActive }) =>
  `shrink-0 rounded-full border px-4 py-2 transition-colors ${
    isActive
      ? "border-[#842849] bg-[#842849] text-white"
      : "border-[#842849] text-[#842849] hover:bg-[#f8ded8]"
  }`;

const Navbar = () => {
  const { account } = useAuth();
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4cbbb] bg-[#fff8ec]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 font-serif text-xl font-bold"
        >
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#842849] text-xl text-white"
          >
            ✿
          </span>
          Sri Basava Textiles
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex min-w-0 max-w-full items-center gap-1 overflow-x-auto py-1 text-sm font-semibold sm:gap-2"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>

          <NavLink to="/login" className={navLinkClass}>
            Log in
          </NavLink>

          {account?.role === "user" && (
            <NavLink
              to="/cart"
              aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
              className={({ isActive }) =>
                `inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 transition-colors ${
                  isActive
                    ? "border-[#315d28] bg-[#315d28] text-white"
                    : "border-[#a9c790] bg-[#f2f9e9] text-[#315d28] hover:bg-[#e4f2d8]"
                }`
              }
            >
              Cart
              <span
                aria-hidden="true"
                className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-[#315d28]"
              >
                {count}
              </span>
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;