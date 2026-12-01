import { NavLink } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";

const links = [
  { to: "/admin", label: "Overview" },
  { to: "/admin/products/new", label: "Add product" },
  { to: "/admin/products", label: "Edit products" },
  { to: "/admin/account", label: "Switch account" },
];

export default function AdminAsideBar() {
  const { account } = useAuth();

  return (
    <aside className="rounded-2xl bg-[#482335] p-5 text-white lg:sticky lg:top-6">
      <p className="font-serif text-2xl">Store admin</p>
      <nav aria-label="Admin pages" className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-1">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `rounded-xl px-3 py-2.5 text-sm font-semibold ${
                isActive ? "bg-[#ffe4a7] text-[#482335]" : "hover:bg-white/10"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-5 border-t border-white/20 pt-4">
        <p className="text-sm font-semibold">{account?.name || "Administrator"}</p>
        <p className="mt-1 break-all text-xs text-[#f8ded8]">{account?.email}</p>
      </div>
    </aside>
  );
}
