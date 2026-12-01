import { NavLink, useMatch } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";

const links = [
  { to: "/admin", label: "Overview" },
  { to: "/admin/products/new", label: "Add product" },
  { to: "/admin/products", label: "Edit products" },
  { to: "/admin/account", label: "Switch account" },
];

export default function AdminAsideBar() {
  const { account } = useAuth();
  const productRoute = useMatch("/admin/products/:id");
  const isEditing = Boolean(
    productRoute && productRoute.params.id !== "new",
  );

  const name = account?.name?.trim() || "Administrator";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <aside className="rounded-3xl bg-[#482335] p-4 text-white shadow-sm sm:p-5 lg:sticky lg:top-6">
      <div className="border-b border-white/15 px-2 pb-4">
        <p className="font-serif text-2xl leading-tight">Store admin</p>
        <p className="mt-1 text-xs text-[#efd4de]">Sri Basavashwara Textiles</p>
      </div>

      <nav
        aria-label="Admin pages"
        className="my-4 grid grid-cols-2 gap-2 lg:grid-cols-1"
      >
        {links.map(({ to, label }) => {
          const isCurrentSection = to === "/admin/products" && isEditing;

          return (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex min-h-11 items-center rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe4a7] ${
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

      <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-white/10 p-3">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f4d9e3] text-sm font-bold text-[#482335]"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold">{name}</p>
          {account?.email && (
            <p className="mt-0.5 break-all text-xs text-[#efd4de]">
              {account.email}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}