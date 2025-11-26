import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ user, logout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "block px-4 py-2 rounded-lg bg-yellow-500 text-black font-semibold"
            : "block px-4 py-2 rounded-lg hover:bg-yellow-500 hover:text-black transition"
        }
        onClick={() => setMobileMenuOpen(false)}
      >
        Home
      </NavLink>
      <NavLink
        to="/all-games"
        className={({ isActive }) =>
          isActive
            ? "block px-4 py-2 rounded-lg bg-yellow-500 text-black font-semibold"
            : "block px-4 py-2 rounded-lg hover:bg-yellow-500 hover:text-black transition"
        }
        onClick={() => setMobileMenuOpen(false)}
      >
        All Games
      </NavLink>
      <NavLink
        to="/random-page"
        className={({ isActive }) =>
          isActive
            ? "block px-4 py-2 rounded-lg bg-yellow-500 text-black font-semibold"
            : "block px-4 py-2 rounded-lg hover:bg-yellow-500 hover:text-black transition"
        }
        onClick={() => setMobileMenuOpen(false)}
      >
        404 Page
      </NavLink>
    </>
  );

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Mobile toggle + Logo */}
        <div className="flex items-center space-x-3">
          {/* Mobile toggle icon */}
          <button
            className="md:hidden text-yellow-400 text-2xl focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-extrabold text-yellow-400 tracking-wide"
          >
            🎮 ClashHub
          </Link>
        </div>

        {/* Menu for desktop */}
        <div className="hidden md:flex items-center space-x-6">{menuItems}</div>

        {/* User section */}
        <div className="flex items-center space-x-4 relative">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="focus:outline-none flex items-center gap-2"
              >
                <img
                  src={user.photoURL || "https://via.placeholder.com/40"}
                  alt="profile"
                  className="w-9 h-9 rounded-full border-2 border-yellow-400 hover:scale-110 transition-transform"
                />
                <span className="text-gray-200 font-semibold hidden md:inline">
                  {user.displayName || "User"}
                </span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 z-50">
                  <button
                    onClick={() => {
                      navigate("/my-profile");
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left block px-4 py-2 text-gray-200 hover:bg-yellow-500 hover:text-black transition"
                  >
                    My Profile
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-200 hover:bg-yellow-500 hover:text-black transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-3 py-1 rounded-lg transition text-sm"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="border border-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold px-3 py-1 rounded-lg transition text-sm"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu with animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-gray-800 px-4 py-4 space-y-2 rounded-b-xl shadow-lg border-t border-gray-700"
          >
            {menuItems}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
