import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { updatePassword } from "firebase/auth";
import { signOut } from "firebase/auth";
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
  faShoppingBag,
} from "@fortawesome/free-solid-svg-icons";

const Settings = () => {
  // ==========================================
  // 1. STATE MANAGEMENT
  // ==========================================

  // -- Global UI State --
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);

  // -- Auth State --
  const [user, setUser] = useState(null);
  const [showLogoutMsg, setShowLogoutMsg] = useState(false);

  // -- Profile State --
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState(false);

  // -- Address State --
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [addressData, setAddressData] = useState({
    fullName: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  // -- Security State --
  const [newPassword, setNewPassword] = useState("");

  // -- Notification State --
  const [notifications, setNotifications] = useState({
    "Order Status": true,
    Offers: true,
  });

  // -- Orders State --
  const [orders, setOrders] = useState([]);

  // ==========================================
  // 2. LIFECYCLE & DATA FETCHING
  // ==========================================

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Fetch user data (profile & addresses) when user logs in
  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) {
        setName("");
        setSavedName(false);
        setAddresses([]);
        setOrders([]);
        return;
      }

      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          if (data.addresses) {
            setAddresses(data.addresses);
          }

          if (data.orders) {
            setOrders(data.orders);
          } else {
            setOrders([]);
          }

          if (data.name) {
            setName(data.name);
            setSavedName(true);
          } else {
            setSavedName(false);
          }
        } else {
          setSavedName(false);
        }
      } catch (error) {
        console.log("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [user]);

  // ==========================================
  // 3. EVENT HANDLERS
  // ==========================================

  // -- Profile Handlers --
  const saveName = async () => {
    if (!user) return;

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          name: name.trim(),
          email: user.email,
        },
        { merge: true },
      );

      setSavedName(true);
      console.log("Name saved successfully");
    } catch (error) {
      console.log("Firestore Error:", error);
    }
  };

  // -- Address Handlers --
  const saveAddress = async () => {
    if (!user) return;

    let updatedAddresses = [...addresses];
    
    // Set active flag: true if first address, or retain previous active state
    const isFirstAddress = addresses.length === 0;
    const isActive = editIndex !== null ? (addresses[editIndex].active || false) : isFirstAddress;

    const newAddress = {
      ...addressData,
      active: isActive
    };

    if (editIndex !== null) {
      updatedAddresses[editIndex] = newAddress;
    } else {
      updatedAddresses.push(newAddress);
    }

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          addresses: updatedAddresses,
        },
        { merge: true },
      );

      setAddresses(updatedAddresses);
      setAddressData({
        fullName: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
      });
      setEditIndex(null);
      setShowAddressForm(false);
      console.log("Address saved");
    } catch (error) {
      console.log(error);
    }
  };

  const editAddress = (index) => {
    setAddressData(addresses[index]);
    setEditIndex(index);
    setShowAddressForm(true);
  };

  const removeAddress = async (index) => {
    let updatedAddresses = addresses.filter((_, i) => i !== index);
    
    // If the active address is removed and we have remaining addresses, set the first as active
    if (addresses[index]?.active && updatedAddresses.length > 0) {
      updatedAddresses[0] = { ...updatedAddresses[0], active: true };
    }

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          addresses: updatedAddresses,
        },
        { merge: true },
      );

      setAddresses(updatedAddresses);
    } catch (error) {
      console.log(error);
    }
  };

  const setActiveAddress = async (index) => {
    if (!user) return;
    const updatedAddresses = addresses.map((addr, i) => ({
      ...addr,
      active: i === index
    }));

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          addresses: updatedAddresses,
        },
        { merge: true },
      );
      setAddresses(updatedAddresses);
      console.log("Active address updated");
    } catch (error) {
      console.log(error);
    }
  };

  // -- Security Handlers --
  const handlePasswordUpdate = async () => {
    if (!user) return;

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      await updatePassword(user, newPassword);
      alert("Password updated successfully");
      setNewPassword("");
    } catch (error) {
      console.log(error);
      if (error.code === "auth/requires-recent-login") {
        alert("Please log in again before changing password");
      } else {
        alert(error.message);
      }
    }
  };

  // -- Auth Handlers --
  const handleLogout = async () => {
    try {
      setShowLogoutMsg(true); // Trigger the message
      await signOut(auth);
      setUser(null);

      // Hide after 2 seconds
      setTimeout(() => setShowLogoutMsg(false), 2000);
    } catch (error) {
      console.log(error);
      setShowLogoutMsg(false);
    }
  };

  // ==========================================
  // 4. STATIC DATA
  // ==========================================
  const menuItems = [
    { id: "profile", label: "Profile", icon: faUser },
    { id: "address", label: "Addresses", icon: faMapMarkerAlt },
    ...(user ? [{ id: "orders", label: "My Orders", icon: faShoppingBag }] : []),
    { id: "security", label: "Security", icon: faLock },
    { id: "notifications", label: "Notifications", icon: faBell },
    { id: "company", label: "Company Details", icon: faBuilding },
  ];

  // ==========================================
  // 5. MAIN RENDER
  // ==========================================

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

            {user && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-4 px-4 py-3 mt-auto text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
              >
                <FontAwesomeIcon icon={faSignOutAlt} />
                <span className="font-medium">Logout</span>
              </button>
            )}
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

              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Profile Image (static) */}
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                  <img
                    src="https://t3.ftcdn.net/jpg/07/24/59/76/360_F_724597608_pmo5BsVumFcFyHJKlASG2Y2KpkkfiYUU.jpg"
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info Fields */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-[#1a0033] uppercase opacity-50">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={!user ? "----" : "Enter your name"}
                      disabled={!user || savedName || loading}
                      className={`bg-[#f5f5f5] p-3 rounded-xl outline-none border border-transparent ${
                        !user || savedName || loading
                          ? "opacity-60 cursor-not-allowed"
                          : "focus:ring-2 focus:ring-[#ff4500]/20 focus:border-[#ff4500]"
                      }`}
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-[#1a0033] uppercase opacity-50">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={user?.email || "----"}
                      readOnly
                      className="bg-[#f5f5f5] p-3 rounded-xl opacity-60 cursor-not-allowed outline-none"
                    />
                  </div>
                </div>
              </div>

              {user && !savedName && !loading && (
                <button
                  onClick={saveName}
                  className="mt-8 bg-[#1a0033] text-white px-6 py-2 sm:px-8 sm:py-3 rounded-xl font-bold hover:bg-[#1a0033]/90 transition-all shadow-lg"
                >
                  Save Changes
                </button>
              )}
            </div>
          )}

          {/* 2. Address Management */}
          {activeTab === "address" && (
            <div className="animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-[#1a0033]">
                  My Addresses
                </h3>

                {user && (
                  <button
                    onClick={() => {
                      setShowAddressForm(true);
                      setEditIndex(null);

                      setAddressData({
                        fullName: "",
                        street: "",
                        city: "",
                        state: "",
                        pincode: "",
                      });
                    }}
                    className="flex items-center gap-2 text-[#ff4500] font-bold hover:underline"
                  >
                    <FontAwesomeIcon icon={faPlus} /> Add New
                  </button>
                )}
              </div>

              {/* Address Form */}
              {showAddressForm ? (
                <div className="bg-[#f5f5f5] p-5 rounded-2xl mb-6 space-y-4 max-w-md">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={addressData.fullName}
                    onChange={(e) =>
                      setAddressData({
                        ...addressData,
                        fullName: e.target.value,
                      })
                    }
                    className="w-full p-3 rounded-xl outline-none"
                  />

                  <input
                    type="text"
                    placeholder="Street Address"
                    value={addressData.street}
                    onChange={(e) =>
                      setAddressData({
                        ...addressData,
                        street: e.target.value,
                      })
                    }
                    className="w-full p-3 rounded-xl outline-none"
                  />

                  <input
                    type="text"
                    placeholder="City"
                    value={addressData.city}
                    onChange={(e) =>
                      setAddressData({
                        ...addressData,
                        city: e.target.value,
                      })
                    }
                    className="w-full p-3 rounded-xl outline-none"
                  />

                  <input
                    type="text"
                    placeholder="State"
                    value={addressData.state}
                    onChange={(e) =>
                      setAddressData({
                        ...addressData,
                        state: e.target.value,
                      })
                    }
                    className="w-full p-3 rounded-xl outline-none"
                  />

                  <input
                    type="text"
                    placeholder="Pincode"
                    value={addressData.pincode}
                    onChange={(e) =>
                      setAddressData({
                        ...addressData,
                        pincode: e.target.value,
                      })
                    }
                    className="w-full p-3 rounded-xl outline-none"
                  />

                  <div className="flex gap-3">
                    <button
                      onClick={saveAddress}
                      className="bg-[#1a0033] text-white px-6 py-3 rounded-xl font-bold"
                    >
                      Save Address
                    </button>

                    <button
                      onClick={() => {
                        setShowAddressForm(false);
                        setEditIndex(null);

                        setAddressData({
                          fullName: "",
                          street: "",
                          city: "",
                          state: "",
                          pincode: "",
                        });
                      }}
                      className="bg-gray-200 text-[#1a0033] px-6 py-3 rounded-xl font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="max-h-[500px] overflow-y-auto pr-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {addresses.map((address, index) => (
                      <div
                        key={index}
                        className={`border-2 p-5 rounded-2xl bg-white relative shadow-sm transition-all duration-300 ${
                          address.active ? "border-emerald-500 shadow-md shadow-emerald-500/5" : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className={`absolute top-4 right-4 text-white text-[10px] px-2 py-1 rounded-md font-bold uppercase ${
                          address.active ? "bg-emerald-500" : "bg-gray-400"
                        }`}>
                          {address.active ? "Active" : "Address"}
                        </span>

                        <h4 className="font-bold text-[#1a0033]">
                          {address.fullName}
                        </h4>

                        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                          {address.street}
                          <br />
                          {address.city}, {address.state}, {address.pincode}
                        </p>

                        <div className="flex gap-4 mt-4 pt-4 border-t border-gray-50 items-center">
                          <button
                            onClick={() => editAddress(index)}
                            className="text-sm font-bold text-[#1a0033] hover:text-[#ff4500] cursor-pointer"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => removeAddress(index)}
                            className="text-sm font-bold text-gray-400 hover:text-red-500 cursor-pointer"
                          >
                            Remove
                          </button>

                          <button
                            onClick={() => !address.active && setActiveAddress(index)}
                            className={`text-sm font-bold ml-auto transition-colors ${
                              address.active ? "text-emerald-500 cursor-default" : "text-gray-400 hover:text-[#ff4500] cursor-pointer"
                            }`}
                            disabled={address.active}
                          >
                            {address.active ? "✓ Selected" : "Use Active"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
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

          {/* My Orders Section */}
          {activeTab === "orders" && user && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-2xl font-bold text-[#1a0033] mb-8">
                My Orders
              </h3>

              {orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center bg-[#f5f5f5] rounded-3xl border border-gray-100 p-8">
                  <div className="text-5xl mb-4">📦</div>
                  <h4 className="font-bold text-lg text-[#1a0033] mb-2">No Orders Placed Yet</h4>
                  <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
                    Looks like you haven't made any purchases yet. Your future orders will be documented here!
                  </p>
                </div>
              ) : (
                <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                  {[...orders].reverse().map((order) => (
                    <div
                      key={order.orderId}
                      className="border border-gray-100 bg-[#f5f5f5]/30 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      {/* Header */}
                      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-gray-100 pb-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Order ID</p>
                          <p className="font-black text-[#1a0033]">{order.orderId}</p>
                        </div>
                        <div className="text-right sm:text-left">
                          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Date Placed</p>
                          <p className="text-sm font-semibold text-gray-600">{order.date}</p>
                        </div>
                        <div>
                          <span className="bg-[#ff4500]/10 text-[#ff4500] text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider">
                            {order.status || "Confirmed"}
                          </span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-3 mb-4">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4 py-2 border-b border-gray-100 last:border-0">
                            <img
                              src={item.image}
                              alt={item.productDisplayName}
                              className="w-12 h-12 object-cover rounded-xl bg-white border border-gray-100"
                            />
                            <div className="flex-1">
                              <h5 className="font-bold text-sm text-[#1a0033] line-clamp-1">{item.productDisplayName}</h5>
                              <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                            </div>
                            <div className="font-bold text-[#ff4500] text-sm">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-gray-100 bg-[#f5f5f5]/50 px-4 py-3 rounded-2xl">
                        <div>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Shipping To</p>
                          <p className="text-xs font-bold text-[#1a0033] line-clamp-1">{order.address?.fullName || order.address?.street}</p>
                        </div>
                        <div className="ml-auto text-right">
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Amount</p>
                          <p className="text-lg font-black text-[#ff4500]">₹{order.totalAmount.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={!user ? "----" : "New Password"}
                  disabled={!user}
                  className={`w-full bg-[#f5f5f5] p-3 rounded-xl outline-none border border-transparent ${
                    !user
                      ? "opacity-60 cursor-not-allowed"
                      : "focus:border-[#ff4500]"
                  }`}
                />

                {user && (
                  <button
                    onClick={handlePasswordUpdate}
                    className="w-full bg-[#ff4500] text-white py-3 rounded-xl font-bold hover:bg-[#ff4500]/90 transition-all"
                  >
                    Update Password
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-2xl font-bold text-[#1a0033] mb-8">
                Notifications
              </h3>

              <div className="space-y-4">
                {Object.keys(notifications).map((t) => (
                  <div
                    key={t}
                    className="flex items-center justify-between p-4 bg-[#f5f5f5] rounded-xl"
                  >
                    <span className="font-bold text-[#1a0033]">{t}</span>

                    <button
                      onClick={() =>
                        setNotifications({
                          ...notifications,
                          [t]: !notifications[t],
                        })
                      }
                      className={`w-10 h-5 rounded-full relative transition-all ${
                        notifications[t] ? "bg-[#ff4500]" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${
                          notifications[t] ? "right-1" : "left-1"
                        }`}
                      ></div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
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
        </main>
      </div>
    </div>
  );
};

export default Settings;
