import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faMinus,
  faTrash,
  faArrowLeft,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cart: cartItems,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();
  const navigate = useNavigate();

  const handleProductClick = (item) => {
    navigate(`/product/${item.id}`, {
      state: {
        product: item
      }
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
          <FontAwesomeIcon
            icon={faShoppingCart}
            className="text-gray-300 text-3xl"
          />
        </div>
        <h2 className="text-2xl font-bold text-[#1a0033]">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mt-2 mb-8">
          Looks like you haven't added anything yet.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#1a0033] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#1a0033]/90 transition-all flex items-center gap-3"
        >
          <FontAwesomeIcon icon={faArrowLeft} size="sm" />
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-12 mt-7 pb-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black text-[#1a0033] mb-10 flex items-center gap-4">
          Shopping Cart
          <span className="text-sm font-medium bg-[#1a0033]/10 px-3 py-1 rounded-full">
            {cartItems.length} Items
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Cart List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4 border border-transparent hover:border-[#1a0033]/10 transition-all animate-in fade-in duration-300"
              >
                <img
                  src={item.image}
                  alt={item.productDisplayName}
                  onClick={() => handleProductClick(item)}
                  className="w-24 h-24 object-cover rounded-xl bg-gray-100 mix-blend-multiply cursor-pointer hover:opacity-80 transition-opacity"
                />

                <div className="flex-1">
                  <h3 
                    onClick={() => handleProductClick(item)}
                    className="font-bold text-[#1a0033] text-lg line-clamp-2 cursor-pointer hover:text-[#ff4500] transition-colors"
                  >
                    {item.productDisplayName}
                  </h3>
                  <p className="text-[#ff4500] font-black mt-1">
                    ₹{item.price.toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-4">
                  <div className="flex items-center bg-[#f5f5f5] rounded-lg p-1 border border-gray-100">
                    <button
                      onClick={() => decrementQuantity(item.id)}
                      className="w-8 h-8 flex items-center justify-center hover:text-[#ff4500] transition-colors"
                    >
                      <FontAwesomeIcon icon={faMinus} size="xs" />
                    </button>
                    <span className="w-10 text-center font-bold text-[#1a0033]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => incrementQuantity(item.id)}
                      className="w-8 h-8 flex items-center justify-center hover:text-[#ff4500] transition-colors"
                    >
                      <FontAwesomeIcon icon={faPlus} size="xs" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors px-2"
                  >
                    <FontAwesomeIcon icon={faTrash} size="sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-[#1a0033] text-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">
              Order Summary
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
              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-black text-[#ff4500]">
                  ₹{totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/invoice')}
              className="w-full bg-[#ff4500] hover:bg-[#e63e00] text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-[#ff4500]/20 transition-all active:scale-95"
            >
              PROCEED TO CHECKOUT
            </button>

            <p className="text-[10px] text-center text-gray-500 mt-6 uppercase tracking-widest font-bold">
              Secure Checkout • HV_CLOTHS Certified
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
