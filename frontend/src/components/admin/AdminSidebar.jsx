import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  UtensilsCrossed,
  Store,
  X,
  CalendarDays,
  MessageSquare,
} from "lucide-react";

const links = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Orders",
    path: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "Food Management",
    path: "/admin/foods",
    icon: UtensilsCrossed,
  },
  {
    title: "Reservations",
    path: "/admin/reservations",
    icon: CalendarDays,
  },
  {
    title: "Contact Messages",
    path: "/admin/contact-messages",
    icon: MessageSquare,
  },
];

const AdminSidebar = ({ open, onClose }) => {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-white/10 bg-dark-light p-5 transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary">
              Royal Dine
            </h2>
            <p className="text-xs text-muted">Admin Panel</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="space-y-2">
          {links.map(({ title, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-primary font-semibold text-dark"
                    : "text-muted hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {title}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-6 left-5 right-5 border-t border-white/10 pt-5">
          <p className="text-xs text-muted">Royal Dine Management System</p>
          <p className="mt-1 text-xs text-primary">Version 1.0</p>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
