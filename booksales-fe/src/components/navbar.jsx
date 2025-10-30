/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../_services/auth";
import { useState } from "react";
import {
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  ChevronDownIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
/* eslint-enable no-unused-vars */

export default function Navbar() {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const token = localStorage.getItem("auth_token");
  const userInfo = localStorage.getItem("user_info");
  const user = userInfo ? JSON.parse(userInfo) : null;

  const handleLogout = async () => {
    if (token) await logout(token);
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user_info");
    navigate("/login", { replace: true });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative backdrop-blur-md border-b border-slate-200 px-6 py-4 md:px-12 lg:px-20"
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg"></div>
          <span className="text-2xl font-bold text-slate-900">Book.Self</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {["Home", "Book", "Blog", "Services", "About"].map((item) => (
            <Link
              key={item}
              to={
              item === "Home" ? "/" :
              item === "Book" ? "/books" :
              `#`}
              className="text-slate-700 hover:text-slate-900 transition-colors font-medium"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Right Icons + Auth */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <MagnifyingGlassIcon className="w-5 h-5 text-slate-700 cursor-pointer hover:text-slate-900 transition-colors" />

          {/* Cart */}
          <ShoppingBagIcon className="w-5 h-5 text-slate-700 cursor-pointer hover:text-slate-900 transition-colors" />

          {/* User Auth */}
          {token && user ? (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 text-slate-700 hover:text-slate-900 transition-colors font-medium"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden lg:inline">{user.name}</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    <div className="p-4 border-b border-slate-100">
                      <p className="font-semibold text-slate-900">{user.name}</p>
                      <p className="text-sm text-slate-500">{user.email}</p>
                    </div>

                    <div className="py-2">
                      <Link
                        to="/profile"
                        className="flex items-center space-x-3 px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <UserIcon className="w-5 h-5" />
                        <span>Profile</span>
                      </Link>
                      <Link
                        to="/settings"
                        className="flex items-center space-x-3 px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <Cog6ToothIcon className="w-5 h-5" />
                        <span>Settings</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                      >
                        <ArrowRightOnRectangleIcon className="w-5 h-5" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-md"
              >
                Bergabung
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button className="md:hidden">
            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu (Hidden for now - bisa ditambah nanti) */}
      <div className="md:hidden mt-4 hidden">
        {/* Tambahkan mobile menu jika perlu */}
      </div>
    </motion.nav>
  );
}