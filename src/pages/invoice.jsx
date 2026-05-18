import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useCart } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faUser,
  faEnvelope,
  faCreditCard,
  faLock,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
import { sendEmail } from "../Components/emailjs";

const Invoice = () => {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);
  const [primaryAddress, setPrimaryAddress] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    missingName: false,
    missingAddress: false,
    message: "",
  });

  const handlePayment = async () => {
    if (!auth.currentUser) return;
    const email = userData?.email || auth.currentUser?.email;
    if (!email) {
      console.error("No email address found for sending confirmation");
      return;
    }

    const newOrder = {
      orderId: `HV-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      items: cart.map((item) => ({
        id: item.id,
        image: item.image,
        productDisplayName: item.productDisplayName,
        price: item.price,
        quantity: item.quantity,
      })),
      totalAmount: totalPrice,
      address: primaryAddress,
      status: "Confirmed",
    };

    try {
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, {
        orders: arrayUnion(newOrder),
      });
    } catch (error) {
      console.error("Error saving order to Firestore:", error);
    }

    await sendEmail({
      subject: "Your HV_Cloths Order Has Been Confirmed 🛍️",
      user_name: email.split("@")[0],
      user_email: email,
      message: `
Welcome to HV_Cloths!

Thank you for shopping with HV_Cloths!

Your order has been placed successfully and is now being processed.

We’ll notify you once your order has been shipped.

If you have any questions or need assistance, feel free to contact our support team anytime.

Thank you for choosing HV_Cloths ❤️

Best Regards,
Team HV_Cloths
        `,
    });

    setShowSuccess(true);
    clearCart();
    // Auto-redirect to home after 4 seconds
    setTimeout(() => {
      navigate("/");
    }, 4000);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        navigate("/login");
        return;
      }

      try {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          const hasName = data.name && data.name.trim();
          const hasAddress = data.addresses && data.addresses.length > 0;

          if (!hasName || !hasAddress) {
            setErrorModal({
              show: true,
              missingName: !hasName,
              missingAddress: !hasAddress,
              message:
                "Before proceeding to payment, we need a few details to process your order:",
            });
            setLoading(false);
            return;
          }
          const activeAddr =
            data.addresses.find((addr) => addr.active) || data.addresses[0];
          setUserData({ name: data.name, email: currentUser.email });
          setPrimaryAddress(activeAddr);
        } else {
          setErrorModal({
            show: true,
            missingName: true,
            missingAddress: true,
            message:
              "We couldn't find your profile. Please add your checkout details in settings to proceed.",
          });
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#ff4500] border-t-transparent"></div>
      </div>
    );
  }

  if (errorModal.show) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-6 mt-7">
        <div className="bg-[#1a0033] border border-white/10 shadow-2xl rounded-3xl p-8 flex flex-col items-center text-center max-w-sm w-full animate-in fade-in zoom-in duration-300">
          <div className="w-16 h-16 bg-[#ff4500]/10 rounded-full flex flex-col items-center justify-center mb-6 text-[#ff4500]">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-3xl" />
          </div>
          <h3 className="text-white font-black text-2xl leading-tight mb-3">
            Profile Incomplete
          </h3>
          <p className="text-gray-300 text-sm mb-6 leading-relaxed">
            {errorModal.message}
          </p>

          <div className="w-full space-y-3 mb-8 text-left bg-white/5 p-5 rounded-2xl border border-white/10">
            {errorModal.missingName && (
              <div className="flex items-center gap-3 text-white text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff4500] shrink-0"></span>
                <span className="font-medium">Full Name is required</span>
              </div>
            )}
            {errorModal.missingAddress && (
              <div className="flex items-center gap-3 text-white text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff4500] shrink-0"></span>
                <span className="font-medium">
                  Shipping Address is required
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => navigate("/settings")}
            className="w-full bg-[#ff4500] hover:bg-[#e63e00] text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-[#ff4500]/20 active:scale-95 cursor-pointer"
          >
            Go to Settings
          </button>
        </div>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-6 mt-7">
        <div className="bg-[#1a0033] border border-white/10 shadow-2xl rounded-3xl p-8 flex flex-col items-center text-center max-w-sm w-full animate-in fade-in zoom-in duration-300">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex flex-col items-center justify-center mb-6 text-emerald-500">
            <FontAwesomeIcon
              icon={faCheckCircle}
              className="text-3xl animate-bounce"
            />
          </div>
          <h3 className="text-white font-black text-2xl leading-tight mb-3">
            Order Placed!
          </h3>
          <p className="text-gray-300 text-sm mb-6 leading-relaxed">
            Your order has been placed successfully. Thank you for shopping with
            HV_Cloths!
          </p>

          <div className="w-full text-xs text-gray-400 bg-white/5 p-4 rounded-xl border border-white/10 mb-6">
            <p>Your order is processed. Redirecting to home...</p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-full bg-[#ff4500] hover:bg-[#e63e00] text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-[#ff4500]/20 active:scale-95 cursor-pointer"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-12 pb-10 mt-7 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black text-[#1a0033] mb-8">
          Checkout & Invoice
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Billing & Shipping Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#1a0033] mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1a0033]/10 flex items-center justify-center text-[#1a0033]">
                  <FontAwesomeIcon icon={faUser} />
                </div>
                Customer Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                    Full Name
                  </p>
                  <p className="font-bold text-[#1a0033]">
                    {userData?.name || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                    Email Address
                  </p>
                  <p className="font-medium flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="text-gray-300"
                    />
                    {userData?.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#1a0033] mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#ff4500]/10 flex items-center justify-center text-[#ff4500]">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                </div>
                Shipping Address
              </h2>

              {primaryAddress && (
                <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                  <h4 className="font-bold text-[#1a0033] mb-2">
                    {primaryAddress.fullName}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {primaryAddress.street}
                    <br />
                    {primaryAddress.city}, {primaryAddress.state} -{" "}
                    {primaryAddress.pincode}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#1a0033] mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1a0033]/10 flex items-center justify-center text-[#1a0033]">
                  <FontAwesomeIcon icon={faCheckCircle} />
                </div>
                Order Items
              </h2>

              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0"
                  >
                    <img
                      src={item.image}
                      alt={item.productDisplayName}
                      className="w-16 h-16 object-cover rounded-xl bg-gray-50 mix-blend-multiply"
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm text-[#1a0033] line-clamp-1">
                        {item.productDisplayName}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="font-bold text-[#ff4500]">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-[#1a0033] text-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">
              Payment Summary
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center text-gray-400">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-gray-400">
                <span>Shipping</span>
                <span className="text-green-400">FREE</span>
              </div>
              <div className="flex justify-between items-center text-gray-400">
                <span>Taxes</span>
                <span>Included</span>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-lg font-bold">Total Amount</span>
                <span className="text-2xl font-black text-[#ff4500]">
                  ₹{totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              onClick={handlePayment}
              className="w-full bg-[#ff4500] hover:bg-[#e63e00] text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-[#ff4500]/20 transition-all active:scale-95 flex items-center justify-center gap-3 cursor-pointer"
            >
              <FontAwesomeIcon icon={faCreditCard} />
              PAY NOW
            </button>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-widest">
              <FontAwesomeIcon icon={faLock} />
              100% Secure Payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
