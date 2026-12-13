import React, { useState, useEffect } from "react";

import {
  UtensilsCrossed,
  ShoppingBag,
  ShoppingCart,
  UserRound,
  ChevronDown,
  LogOut,
  ClipboardList,
  UserCircle,
} from "lucide-react";

import { Link, NavLink, useNavigate } from "react-router-dom";

import { useCart } from "../hooks/useCart";
import useCustomerAuth from "../hooks/useCustomerAuth";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "About", path: "/about" },
  { name: "Reservation", path: "/reservation" },
  { name: "Contact", path: "/contact" },
  { name: "FAQ", path: "/faq" },
];

const Navbar = () => {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const { cartCount } = useCart();
  const { customer, logout } = useCustomerAuth();

  // Prevent body scrolling while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close account dropdown after navigation
  const closeAccountMenu = () => {
    setAccountOpen(false);
    setMenuOpen(false);
  };

  // Customer logout
  const handleLogout = () => {
    logout();
    closeAccountMenu();
    navigate("/customer/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-colors duration-300
     ${isActive ? "text-primary" : "text-cream hover:text-primary"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-dark/95 backdrop-blur-md">
      <div className="container-custom flex h-20 items-center justify-between gap-6">
        {/* Restaurant Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Royal Dine Home"
          onClick={closeAccountMenu}
        >
          <UtensilsCrossed size={28} className="text-primary" />

          <span className="font-heading text-2xl font-bold text-cream">
            Royal
            <span className="text-primary">Dine.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 lg:flex">
          {/* Shopping Cart */}
          <Link
            to="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center text-white transition hover:text-primary"
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-dark">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Customer Account */}
          {customer ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen(!accountOpen)}
                aria-expanded={accountOpen}
                aria-haspopup="true"
                className="flex items-center gap-2 rounded-md border border-primary/40 px-4 py-2 text-sm font-semibold text-cream transition hover:border-primary hover:text-primary"
              >
                <UserRound size={18} />

                <span className="max-w-28 truncate">
                  {customer.name || "My Account"}
                </span>

                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    accountOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-xl border border-white/10 bg-dark-light shadow-xl">
                  <div className="border-b border-white/10 px-4 py-3">
                    <p className="text-sm font-semibold text-cream">
                      {customer.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted">
                      {customer.email}
                    </p>
                  </div>

                  <Link
                    to="/customer/profile"
                    onClick={closeAccountMenu}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-cream transition hover:bg-white/5 hover:text-primary"
                  >
                    <UserCircle size={18} />
                    My Profile
                  </Link>

                  <Link
                    to="/customer/orders"
                    onClick={closeAccountMenu}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-cream transition hover:bg-white/5 hover:text-primary"
                  >
                    <ClipboardList size={18} />
                    My Orders
                  </Link>
                  <Link to="/customer/reservations">My Reservations</Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 border-t border-white/10 px-4 py-3 text-sm text-red-400 transition hover:bg-red-500/10"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/customer/login"
                className="flex items-center gap-2 rounded-md border border-primary px-5 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-dark"
              >
                <UserRound size={17} />
                Login
              </Link>

              <Link
                to="/customer/register"
                className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-dark transition hover:bg-primary-dark"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-5 lg:hidden">
          <Link
            to="/cart"
            className="relative text-cream"
            aria-label="Shopping cart"
          >
            <ShoppingBag size={23} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-dark">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Animated Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5"
          >
            <span
              className={`block h-0.5 w-7 bg-primary transition-all duration-300 ${
                menuOpen ? "translate-y-1 rotate-45" : ""
              }`}
            />

            <span
              className={`block h-0.5 w-7 bg-primary transition-all duration-300 ${
                menuOpen ? "-translate-y-1 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-white/10 bg-dark shadow-xl transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible max-h-[calc(100dvh-5rem)] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="container-custom flex max-h-[calc(100dvh-5rem)] flex-col gap-2 overflow-y-auto py-6">
          {/* Main Links */}
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-md px-4 py-3 text-base font-medium transition ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-cream hover:bg-white/5 hover:text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="my-3 border-t border-white/10" />

          {/* Mobile Customer Account */}
          {customer ? (
            <>
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="rounded-full bg-primary/10 p-3">
                  <UserRound size={22} className="text-primary" />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-cream">{customer.name}</p>
                  <p className="truncate text-xs text-muted">
                    {customer.email}
                  </p>
                </div>
              </div>

              <Link
                to="/customer/profile"
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeAccountMenu}
                className="flex items-center gap-3 rounded-md px-4 py-3 text-cream transition hover:bg-white/5 hover:text-primary"
              >
                <UserCircle size={19} />
                My Profile
              </Link>

              <Link
                to="/customer/orders"
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeAccountMenu}
                className="flex items-center gap-3 rounded-md px-4 py-3 text-cream transition hover:bg-white/5 hover:text-primary"
              >
                <ClipboardList size={19} />
                My Orders
              </Link>

              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-md px-4 py-3 text-red-400 transition hover:bg-red-500/10"
              >
                <LogOut size={19} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/customer/login"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md border border-primary px-5 py-3 font-semibold text-primary"
              >
                <UserRound size={18} />
                Login
              </Link>

              <Link
                to="/customer/register"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-md bg-primary px-5 py-3 text-center font-semibold text-dark"
              >
                Create Account
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
