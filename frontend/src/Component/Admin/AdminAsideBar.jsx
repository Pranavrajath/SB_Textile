import { NavLink, useMatch } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";

const links = [
  { to: "/admin", label: "Overview" },
  { to: "/admin/products/new", label: "Add product" },
  { to: "/admin/products", label: "Edit products" },
  { to: "/admin/account", label: "Switch account" },
];

const linkClass =
  "flex min-h-11 min-w-0 items-center rounded-xl px-3 py-2 text-sm font-semibold leading-snug [overflow-wrap:anywhere] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe4a7]";

export default function AdminAsideBar() {
  const { account } = useAuth();
  const productRoute = useMatch("/admin/products/:id");
  const isEditing = Boolean(
    productRoute && productRoute.params.id?.toLowerCase() !== "new",
  );

  const name = account?.name?.trim() || "Administrator";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <aside
      aria-label="Store administration"
      className="w-full min-w-0 rounded-2xl bg-[#482335] p-3 text-white shadow-sm sm:rounded-3xl sm:p-5 lg:sticky lg:top-6 lg:self-start"
    >
      <div className="border-b border-white/15 px-1 pb-3 sm:pb-4">
        <p className="font-serif text-xl leading-tight sm:text-2xl">
          Store admin
        </p>
        <p className="mt-1 text-xs text-[#efd4de]">
          Sri Basavashwara Textiles
        </p>
      </div>

      <nav
        aria-label="Admin pages"
        className="my-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:my-4 lg:grid-cols-1"
      >
        {links.map(({ to, label }) => {
          const isCurrentSection = to === "/admin/products" && isEditing;

          return (
            <NavLink
              key={to}
              to={to}
              end
              aria-current={isCurrentSection ? "location" : "page"}
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive || isCurrentSection
                    ? "bg-[#ffe4a7] text-[#482335]"
                    : "text-[#fff3f6] hover:bg-white/10"
                }`
              }
            >
              {label}
            </NavLink>
          );
        })}
      </nav>

      <div className="flex min-w-0 items-center gap-2.5 rounded-xl bg-white/10 p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f4d9e3] text-sm font-bold text-[#482335] sm:size-10"
        >
          {initials}
        </span>

        <div className="min-w-0 [overflow-wrap:anywhere]">
          <p className="text-sm font-semibold">{name}</p>
          {account?.email && (
            <p className="mt-0.5 text-xs text-[#efd4de]">
              {account.email}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}