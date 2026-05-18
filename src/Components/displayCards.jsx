import React from "react";
import { useCart } from "../context/CartContext";

const DisplayCard = ({ product, onClick }) => {
  const { addToCart, getQuantity, incrementQuantity, decrementQuantity } =
    useCart();
  const quantity = getQuantity(product.id);

  return (
    <div className="group bg-white rounded-2xl sm:rounded-[2.5rem] p-2 sm:p-4 shadow-sm sm:shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-lg sm:hover:shadow-[0_25px_50px_rgba(26,0,51,0.12)] hover:-translate-y-1 sm:hover:-translate-y-2 overflow-hidden transition-all duration-500 ease-out flex flex-col">
      {/* IMAGE */}
      <div
        onClick={onClick}
        className="cursor-pointer relative aspect-[4/5] rounded-xl sm:rounded-[2rem] border-[4px] sm:border-[8px] border-[#f5f5f5] overflow-hidden mb-3 sm:mb-6"
        style={{
          backgroundImage: `url(${product.image})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-[#1a0033]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
          <button className="bg-white text-[#1A0033] px-3 py-1.5 sm:px-6 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[10px] sm:text-xs transform translate-y-4 group-hover:translate-y-0 transition-transform">
            Quick View
          </button>
        </div>
      </div>

      {/* INFO */}
      <div className="px-1 sm:px-2 flex flex-col flex-grow">
        <p className="text-[8px] sm:text-[10px] text-[#ff4500] font-black uppercase tracking-widest mb-1">
          {product.articleType}
        </p>

        <h3 className="text-xs sm:text-lg font-bold text-[#1A0033] mb-1 sm:mb-2 line-clamp-2">
          {product.productDisplayName}
        </h3>

        <p className="text-[10px] sm:text-sm text-gray-500 mb-2 sm:mb-4">
          {product.gender} • {product.baseColour}
        </p>

        <div className="flex justify-between items-center mt-auto">
          <span className="text-sm sm:text-xl font-black text-[#ff4500]">
            ₹{product.price}
          </span>

          {quantity > 0 ? (
            <div className="flex items-center bg-[#1a0033]/5 rounded-full px-1 sm:px-2 py-0.5 sm:py-1 gap-1 sm:gap-3 border border-[#1a0033]/10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  decrementQuantity(product.id);
                }}
                className="w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center bg-white shadow-sm hover:bg-gray-100 text-[#1a0033] font-bold text-[10px] sm:text-base transition-colors cursor-pointer flex-shrink-0"
              >
                -
              </button>
              <span className="font-bold text-[10px] sm:text-sm text-[#1A0033] w-3 text-center flex-shrink-0">
                {quantity}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  incrementQuantity(product.id);
                }}
                className="w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center bg-[#ff4500] shadow-sm hover:bg-[#e63e00] text-white font-bold text-[10px] sm:text-base transition-colors cursor-pointer flex-shrink-0"
              >
                +
              </button>
            </div>
          ) : (
            <div
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              className="mb-3 h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-[#1a0033]/5 flex items-center justify-center hover:bg-[#ff4500] hover:text-white transition-colors cursor-pointer flex-shrink-0"
            >
              <span className="font-bold text-xs sm:text-base">+</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DisplayCard;
