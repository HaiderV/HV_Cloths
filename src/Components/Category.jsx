import React, { useState } from "react";

const CategoryProductSection = () => {
  const [activeCategory, setActiveCategory] = useState("Man");

  // Category List
  const categories = ["Man", "Woman", "Summer", "Winter", "Festivals"];

  // Demo Dataset
  const productsData = {
    Man: [
      {
        id: 101,
        name: "Tailored Blazer",
        price: "₹4,999",
        img: "https://unsplash.com",
      },
      {
        id: 102,
        name: "Classic Chinos",
        price: "₹2,499",
        img: "https://unsplash.com",
      },
    ],
    Woman: [
      {
        id: 201,
        name: "Silk Wrap Dress",
        price: "₹3,899",
        img: "https://unsplash.com",
      },
      {
        id: 202,
        name: "Velvet Clutch",
        price: "₹1,299",
        img: "https://unsplash.com",
      },
    ],
    Summer: [
      {
        id: 301,
        name: "Linen Shirt",
        price: "₹1,899",
        img: "https://unsplash.com",
      },
    ],
    Winter: [
      {
        id: 401,
        name: "Puffer Jacket",
        price: "₹5,499",
        img: "https://unsplash.com",
      },
    ],
    Festivals: [
      {
        id: 501,
        name: "Embroidered Kurta",
        price: "₹2,999",
        img: "https://unsplash.com",
      },
    ],
  };

  return (
    <section className="bg-[#f5f5f5] py-24 px-6 sm:px-12 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-[2px] w-6 bg-[#ff4500]"></span>
            <span className="text-[#ff4500] text-xs font-black uppercase tracking-[0.3em]">
              Collections
            </span>
            <span className="h-[2px] w-6 bg-[#ff4500]"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A0033]">
            Shop by <span className="text-[#ff4500]">Category</span>
          </h2>
        </div>

        {/* Dynamic Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#1A0033] text-white shadow-xl shadow-[#1A0033]/20 scale-105"
                  : "bg-white text-[#1A0033]/50 hover:text-[#1A0033] border border-transparent hover:border-[#1A0033]/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid - Reusing your Card Design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productsData[activeCategory].map((product) => (
            <div
              key={product.id}
              className="group animate-in fade-in zoom-in-95 duration-500 bg-white rounded-[2.5rem] p-4 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_50px_rgba(26,0,51,0.12)] overflow-hidden transition-all"
            >
              {/* Image Frame (Hero-Style) */}
              <div
                className="relative aspect-[4/5] rounded-[2rem] border-[8px] border-[#f5f5f5] overflow-hidden mb-6"
                style={{
                  backgroundImage: `url(${product.img})`,
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }}
              >
                <div className="absolute inset-0 bg-[#1a0033]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <button className="bg-white text-[#1A0033] px-6 py-2 rounded-xl font-bold text-xs transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    Quick View
                  </button>
                </div>
              </div>

              {/* Text Info */}
              <div className="px-2">
                <h3 className="text-lg font-bold text-[#1A0033] mb-1">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-[#ff4500]">
                    {product.price}
                  </span>
                  <div className="h-8 w-8 rounded-full bg-[#1a0033]/5 flex items-center justify-center group-hover:bg-[#ff4500] group-hover:text-white transition-colors">
                    <span className="font-bold">+</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryProductSection;
