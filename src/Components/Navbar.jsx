import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import logoutUser from "../logoutUser";
import { useCart } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faMapMarkerAlt,
  faLock,
  faBell,
  faSignOutAlt,
} from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogoutMsg, setShowLogoutMsg] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      setShowLogoutMsg(true); // Trigger the message
      await signOut(auth);
      setUser(null);
      setIsOpen(false);

      // Hide after 2 seconds
      setTimeout(() => setShowLogoutMsg(false), 2000);
    } catch (error) {
      console.log(error);
      setShowLogoutMsg(false);
    }
  };

  const getUsername = (user) => {
    if (!user) return "";
    return user.displayName || user.email.split("@")[0];
  };

  const navLinkClasses = ({ isActive }) =>
    `px-3 sm:px-4 py-2 rounded-full transition-all duration-300 text-sm md:text-base font-medium whitespace-nowrap ${
      isActive
        ? "bg-[#FF4500] text-white shadow-lg shadow-orange-500/20"
        : "text-white/80 hover:text-[#FF4500] hover:bg-white/5"
    }`;

  const sidebarLinkClasses = ({ isActive }) =>
    `w-full px-6 py-3 text-lg font-serif tracking-wide transition-all ${
      isActive
        ? "text-[#FF4500] bg-white/5"
        : "text-white hover:pl-10 hover:text-[#FF4500]"
    }`;

  return (
    <>
      {/* Toast Message */}
      {showLogoutMsg && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 shadow-2xl rounded-2xl p-6 flex flex-col items-center gap-3 w-full max-w-xs animate-in fade-in zoom-in duration-300">
            <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center">
              <FontAwesomeIcon
                icon={faSignOutAlt}
                className="text-red-400 text-xl"
              />
            </div>
            <div className="text-center">
              <h3 className="text-white font-bold text-lg leading-tight">
                Logged Out
              </h3>
              <p className="text-zinc-400 text-sm mt-1">
                See you soon at HV_Cloths
              </p>
            </div>
          </div>
        </div>
      )}

      {/* NAV WRAPPER */}
      <div className="fixed top-4 left-0 w-full flex justify-center z-[1000] px-3 sm:px-4">
        <nav className="w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-[#1A0033]/90 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl overflow-visible">
          {/* LEFT: MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white p-2 hover:text-[#FF4500] flex-shrink-0"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor">
              <path strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>

          {/* LOGO */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <NavLink to="/" className="group">
              <h2 className="text-[#f5f5f5] text-xl sm:text-2xl font-black italic tracking-tighter pb-1">
                HV_<span className="text-[#ff4500]">Cloths</span>
              </h2>
            </NavLink>
          </div>

          {/* DESKTOP NAV */}
          <ul className="hidden md:flex items-center gap-2 lg:gap-4 flex-shrink-0">
            <li>
              <NavLink to="/" className={navLinkClasses}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/search" className={navLinkClasses}>
                Search
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings" className={navLinkClasses}>
                Settings
              </NavLink>
            </li>
          </ul>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center flex-shrink-0">
            <NavLink
              to="/cart"
              className="relative flex items-center justify-center sm:mr-2.5"
            >
              {/* Cart Button */}
              <div className="relative p-2 sm:p-2.5 rounded-full hover:bg-white/10 transition-all duration-300">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-white hover:text-[#FF4500] transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>

                {/* Badge */}
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 bg-[#FF4500] text-white text-[9px] sm:text-[10px] font-bold min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full leading-none">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </div>
            </NavLink>

            {/* AUTH BUTTONS */}
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-white/10">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-end leading-tight">
                    <span className="text-white text-xs pb-1">Welcome,</span>
                    <span className="text-[#FF4500] font-bold text-[10px] uppercase tracking-widest truncate max-w-[100px]">
                      {getUsername(user)}
                    </span>
                  </div>
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-white/20 hover:border-red-500 group relative cursor-pointer shadow-lg transition-all"
                    onClick={handleLogout}
                    title="Logout"
                  >
                    <div className="absolute inset-0 bg-red-500/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                    </div>
                    <img
                      src={
                        user.photoURL ||
                        "https://t3.ftcdn.net/jpg/07/24/59/76/360_F_724597608_pmo5BsVumFcFyHJKlASG2Y2KpkkfiYUU.jpg"
                      }
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="px-4 py-2 text-sm font-semibold text-white border border-white/20 rounded-full hover:border-[#FF4500] hover:text-[#FF4500] transition-all"
                  >
                    Login
                  </NavLink>

                  <NavLink
                    to="/register"
                    className="px-4 py-2 text-sm font-semibold bg-[#FF4500] text-white rounded-full hover:bg-[#e63e00] transition-all"
                  >
                    Register
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </nav>
      </div>

      {/* OVERLAY */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[2000] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 h-full w-[80%] max-w-sm bg-[#1A0033] z-[2001] shadow-2xl transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          {/* HEADER */}
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-[#f5f5f5] text-2xl font-black italic tracking-tighter pb-1">
              HV_<span className="text-[#ff4500]">Cloths</span>
            </h2>

            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-[#FF4500]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor">
                <path strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* LINKS */}
          <nav className="flex flex-col gap-2">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={sidebarLinkClasses}
            >
              Home
            </NavLink>
            <NavLink
              to="/search"
              onClick={() => setIsOpen(false)}
              className={sidebarLinkClasses}
            >
              Search
            </NavLink>
            <NavLink
              to="/settings"
              onClick={() => setIsOpen(false)}
              className={sidebarLinkClasses}
            >
              Settings
            </NavLink>
          </nav>

          {/* FOOTER AUTH / PROFILE */}
          <div className="mt-auto pt-6 border-t border-white/10 flex gap-3">
            {user ? (
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    className="w-10 h-10 rounded-full border border-[#FF4500]"
                    src={
                      user.photoURL ||
                      "https://t3.ftcdn.net/jpg/07/24/59/76/360_F_724597608_pmo5BsVumFcFyHJKlASG2Y2KpkkfiYUU.jpg"
                    }
                    alt="User"
                  />
                  <div>
                    <p className="text-white text-sm font-bold truncate max-w-[120px]">
                      {getUsername(user)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-white/10 rounded-full text-white hover:bg-red-500/80 transition-colors text-sm font-semibold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-2 border border-white/20 rounded-full text-white hover:text-[#FF4500] hover:border-[#FF4500]"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-2 bg-[#FF4500] rounded-full text-white"
                >
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
