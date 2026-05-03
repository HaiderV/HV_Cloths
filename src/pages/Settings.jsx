import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faMapMarkerAlt,
  faLock,
  faBell,
  faSignOutAlt,
  faCamera,
  faPlus,
  faBuilding,
  faGlobe,
  faEnvelope,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const menuItems = [
    { id: "profile", label: "Profile", icon: faUser },
    { id: "address", label: "Addresses", icon: faMapMarkerAlt },
    { id: "security", label: "Security", icon: faLock },
    { id: "notifications", label: "Notifications", icon: faBell },
    { id: "company", label: "Company Details", icon: faBuilding },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center p-4 md:p-10 font-sans">
      <div className="w-full max-w-6xl flex flex-col md:flex-row bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        {/* Sidebar */}
        <aside className="w-full md:w-72 bg-[#1a0033] p-6 text-white">
          <div className="mb-8 hidden md:block">
            <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
          </div>

          <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all whitespace-nowrap md:w-full ${
                  activeTab === item.id
                    ? "bg-[#ff4500] text-white shadow-lg"
                    : "hover:bg-white/10 text-gray-300"
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}

            <button className="flex items-center gap-4 px-4 py-3 mt-auto text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
              <FontAwesomeIcon icon={faSignOutAlt} />
              <span className="font-medium">Logout</span>
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto bg-white">
          {/* 1. Profile Section */}
          {activeTab === "profile" && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-2xl font-bold text-[#1a0033] mb-8">
                Account Information
              </h3>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-2xl bg-[#f5f5f5] border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                    <FontAwesomeIcon
                      icon={faUser}
                      className="text-4xl text-gray-300"
                    />
                  </div>
                  <button className="absolute -bottom-2 -right-2 bg-[#ff4500] text-white p-2 rounded-lg shadow-lg hover:scale-110 transition-transform">
                    <FontAwesomeIcon icon={faCamera} size="sm" />
                  </button>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-[#1a0033] uppercase opacity-50">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className="bg-[#f5f5f5] p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#ff4500]/20 border border-transparent focus:border-[#ff4500]"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-[#1a0033] uppercase opacity-50">
                      Email Address (Read Only)
                    </label>
                    <input
                      type="email"
                      value="john@example.com"
                      readOnly
                      className="bg-[#f5f5f5] p-3 rounded-xl opacity-60 cursor-not-allowed outline-none"
                    />
                  </div>
                </div>
              </div>
              <button className="mt-8 bg-[#1a0033] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#1a0033]/90 transition-all shadow-lg">
                Save Changes
              </button>
            </div>
          )}

          {/* 2. Address Management */}
          {activeTab === "address" && (
            <div className="animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-[#1a0033]">
                  My Addresses
                </h3>
                <button className="flex items-center gap-2 text-[#ff4500] font-bold hover:underline">
                  <FontAwesomeIcon icon={faPlus} /> Add New
                </button>
              </div>
              <div className="border-2 border-[#ff4500] p-5 rounded-2xl bg-white relative shadow-sm max-w-sm">
                <span className="absolute top-4 right-4 bg-[#ff4500] text-white text-[10px] px-2 py-1 rounded-md font-bold uppercase">
                  Default
                </span>
                <h4 className="font-bold text-[#1a0033]">John Doe</h4>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  123 Street Name, Area Path
                  <br />
                  City, State, 560001
                </p>
                <div className="flex gap-4 mt-4 pt-4 border-t border-gray-50">
                  <button className="text-sm font-bold text-[#1a0033] hover:text-[#ff4500]">
                    Edit
                  </button>
                  <button className="text-sm font-bold text-gray-400 hover:text-red-500">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 5. Company Details (New) */}
          {activeTab === "company" && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-2xl font-bold text-[#1a0033] mb-8">
                Company Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#ff4500]/10 flex items-center justify-center text-[#ff4500] shrink-0">
                      <FontAwesomeIcon icon={faBuilding} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1a0033]">HV_Cloths HQ</h4>
                      <p className="text-sm text-gray-500">
                        Fashion District, Plot 42
                        <br />
                        Industrial Hub, Bangalore 560001
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1a0033]/10 flex items-center justify-center text-[#1a0033] shrink-0">
                      <FontAwesomeIcon icon={faGlobe} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1a0033]">Website</h4>
                      <p className="text-sm text-[#ff4500] font-medium">
                        ://hvcloths.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1a0033]/10 flex items-center justify-center text-[#1a0033] shrink-0">
                      <FontAwesomeIcon icon={faEnvelope} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1a0033]">
                        Support Email
                      </h4>
                      <p className="text-sm text-gray-500">
                        support@hvcloths.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#ff4500]/10 flex items-center justify-center text-[#ff4500] shrink-0">
                      <FontAwesomeIcon icon={faPhoneAlt} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1a0033]">Contact Line</h4>
                      <p className="text-sm text-gray-500">+91 80 1234 5678</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-10 p-6 bg-[#f5f5f5] rounded-2xl border border-gray-200">
                <h4 className="text-xs font-black text-[#1a0033] uppercase tracking-widest mb-2">
                  Legal Information
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  HV_Cloths is a registered trademark of HV Ventures. All rights
                  reserved. Registered under the Ministry of Commerce and
                  Industry. CIN: U74999KA2024PTC123456.
                </p>
              </div>
            </div>
          )}

          {/* Security & Notifications (Remaining logic) */}
          {activeTab === "security" && (
            <div className="max-w-md animate-in fade-in duration-300">
              <h3 className="text-2xl font-bold text-[#1a0033] mb-8">
                Security
              </h3>
              <div className="space-y-4">
                <input
                  type="password"
                  placeholder="New Password"
                  className="w-full bg-[#f5f5f5] p-3 rounded-xl outline-none focus:border-[#ff4500] border border-transparent"
                />
                <button className="w-full bg-[#ff4500] text-white py-3 rounded-xl font-bold">
                  Update Password
                </button>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-2xl font-bold text-[#1a0033] mb-8">
                Notifications
              </h3>
              <div className="space-y-4">
                {["Order Status", "Offers"].map((t) => (
                  <div
                    key={t}
                    className="flex items-center justify-between p-4 bg-[#f5f5f5] rounded-xl"
                  >
                    <span className="font-bold text-[#1a0033]">{t}</span>
                    <div className="w-10 h-5 bg-[#ff4500] rounded-full relative">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Settings;
