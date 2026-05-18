import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp, faLock } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useLocation } from "react-router-dom";
import {
  faInstagram,
  faLinkedinIn,
  faXTwitter,
  faFacebookF,
  faCcVisa,
  faCcMastercard,
  faCcPaypal,
  faCcApplePay,
  faCcAmex,
  faGooglePay,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#1a0033] pt-16 sm:pt-20 pb-10 px-6 sm:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* GRID SYSTEM */}
        {/* Mobile: 1 col for Brand, 2 cols for Links, 1 col for Payments */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 sm:gap-10 mb-12 sm:mb-16">
          {/* Brand & Socials - Full width on smallest screens */}
          <div className="space-y-6 col-span-2 lg:col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
            <h2 className="text-[#f5f5f5] text-3xl sm:text-4xl font-black italic tracking-tight">
              HV_<span className="text-[#ff4500]">Cloths</span>
            </h2>
            <div className="space-y-3">
              <p className="text-[#f5f5f5]/50 text-[10px] font-bold uppercase tracking-[0.2em]">
                Follow Our Journey
              </p>
              <div className="flex justify-center sm:justify-start gap-3">
                {[faInstagram, faLinkedinIn, faXTwitter, faFacebookF].map(
                  (icon, i) => (
                    <div
                      key={i}
                      className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#f5f5f5] hover:bg-[#ff4500] hover:border-[#ff4500] transition-all cursor-pointer shadow-lg active:scale-90"
                    >
                      <FontAwesomeIcon icon={icon} size="lg" />
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Shop - Half width on mobile */}
          <div className="space-y-5 flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="text-[#f5f5f5] font-bold text-base tracking-wide border-b border-[#ff4500] pb-1 inline-block">
              Shop
            </h4>
            <ul className="space-y-3 text-[#f5f5f5]/60 text-sm">
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/search")}
              >
                Men's Apparel
              </li>
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/search")}
              >
                Women's Fashion
              </li>
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/search")}
              >
                Summer Drop
              </li>
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/search")}
              >
                Winter Wear
              </li>
            </ul>
          </div>

          {/* Support - Half width on mobile */}
          <div className="space-y-5 flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="text-[#f5f5f5] font-bold text-base tracking-wide border-b border-[#ff4500] pb-1 inline-block">
              Support
            </h4>
            <ul className="space-y-3 text-[#f5f5f5]/60 text-sm">
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/settings")}
              >
                Track Order
              </li>
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/settings")}
              >
                Returns
              </li>
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/settings")}
              >
                Contact Us
              </li>
              <li
                className="hover:text-[#ff4500] transition-colors cursor-pointer"
                onClick={() => navigate("/settings")}
              >
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Payments - Full width on smallest screens */}
          <div className="space-y-6 col-span-2 lg:col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="text-[#f5f5f5] font-bold text-base flex items-center gap-3">
              <FontAwesomeIcon icon={faLock} className="text-[#ff4500]" />
              Secure Payment
            </h4>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              {[faCcVisa, faCcMastercard, faCcPaypal, faCcApplePay].map(
                (icon, i) => (
                  <div
                    key={i}
                    className="h-10 w-14 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-[#f5f5f5]/20 hover:text-[#ff4500] transition-all"
                  >
                    <FontAwesomeIcon icon={icon} />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-8 pt-8 border-t border-white/5">
          <div className="text-center sm:text-left">
            <p className="text-[#f5f5f5]/20 text-[10px] uppercase tracking-[0.3em] mb-1">
              © {new Date().getFullYear()} HV_Cloths
            </p>
            <p className="text-[#f5f5f5]/10 text-[9px] uppercase tracking-widest">
              Handcrafted for Excellence
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-4 bg-white/5 border border-white/10 pl-6 pr-2 py-2 rounded-2xl hover:bg-[#ff4500] hover:border-[#ff4500] transition-all duration-500 shadow-xl"
          >
            <span className="text-[#f5f5f5] text-xs font-black uppercase tracking-widest">
              Back to Top
            </span>
            <div className="h-10 w-10 rounded-xl bg-[#ff4500] group-hover:bg-white flex items-center justify-center transition-colors shadow-inner">
              <FontAwesomeIcon
                icon={faArrowUp}
                className="text-white group-hover:text-[#ff4500] transition-colors"
              />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
