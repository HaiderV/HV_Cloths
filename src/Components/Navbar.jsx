import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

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
      {/* NAV WRAPPER */}
      <div className="fixed top-4 left-0 w-full flex justify-center z-[1000] px-2 sm:px-4">
        <nav className="w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 bg-[#1A0033]/90 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
          {/* LEFT: MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white p-2 hover:text-[#FF4500]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor">
              <path strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>

          {/* LOGO */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="group">
              <h2 className="text-[#f5f5f5] text-2xl font-black italic tracking-tighter pb-1">
                HV_<span className="text-[#ff4500]">Cloths</span>
              </h2>
            </NavLink>
          </div>

          {/* DESKTOP NAV */}
          <ul className="hidden md:flex items-center gap-2 lg:gap-4">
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
          <div className="flex items-center gap-2 sm:gap-3">
            <NavLink to="/cart">
              {/* CART */}
              <div className="relative cursor-pointer group">
                <div className="p-2 rounded-full group-hover:bg-white/10">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-[#FF4500]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>

                <span className="absolute -top-1 -right-1 bg-[#FF4500] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-[#1A0033]">
                  0
                </span>
              </div>
            </NavLink>

            {/* PROFILE (HIDDEN ON SMALL) */}
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-white/10">
              <div className="hidden lg:flex flex-col items-end leading-tight">
                <span className="text-white text-xs">Welcome,</span>
                <span className="text-white/60 text-[10px] uppercase tracking-widest">
                  Alex Doe
                </span>
              </div>

              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-white/20 hover:border-[#FF4500]">
                <img
                  src="https://t3.ftcdn.net/jpg/07/24/59/76/360_F_724597608_pmo5BsVumFcFyHJKlASG2Y2KpkkfiYUU.jpg"
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </div>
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

          {/* FOOTER PROFILE */}
          <div className="mt-auto pt-6 border-t border-white/10 flex items-center gap-3">
            <img
              className="w-10 h-10 rounded-full border border-[#FF4500]"
              src="https://t3.ftcdn.net/jpg/07/24/59/76/360_F_724597608_pmo5BsVumFcFyHJKlASG2Y2KpkkfiYUU.jpg"
              alt="User"
            />
            <div>
              <p className="text-white text-sm">Alex Doe</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
