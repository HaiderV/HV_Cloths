import React from "react";

const FeatureSection = () => {
  // Demo Data Object
  const products = [
    {
      id: 1,
      name: "Vintage Silk Shirt",
      collection: "Summer 2024",
      price: "₹1,499",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 2,
      name: "Urban Cargo Pants",
      collection: "Streetwear",
      price: "₹2,199",
      image:
        "https://plus.unsplash.com/premium_photo-1695575576052-7c271876b075?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 3,
      name: "Minimalist Hoodie",
      collection: "Essentials",
      price: "₹1,899",
      image:
        "https://plus.unsplash.com/premium_photo-1707932495000-5748b915e4f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZhc2hpb258ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 4,
      name: "Classic Denim Jacket",
      collection: "Outerwear",
      price: "₹3,499",
      image:
        "https://images.unsplash.com/photo-1608748010899-18f300247112?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZhc2hpb258ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 5,
      name: "Vintage Silk Shirt",
      collection: "Summer 2024",
      price: "₹1,499",
      image:
        "https://media.istockphoto.com/id/2227647591/photo/macho-gen-z-guy.webp?a=1&b=1&s=612x612&w=0&k=20&c=yWHYxR37nn8vz6jX_rXRZprvFDY5PvN8CgQU7frTr8k=",
    },
    {
      id: 6,
      name: "Urban Cargo Pants",
      collection: "Streetwear",
      price: "₹2,199",
      image:
        "https://media.istockphoto.com/id/1293903541/photo/young-woman-stock-photo.jpg?s=612x612&w=0&k=20&c=AvQGpGDrH-0nUNAL-uHuc1uidcTiiLbovyKJjsN_mOk=",
    },
    {
      id: 7,
      name: "Minimalist Hoodie",
      collection: "Essentials",
      price: "₹1,899",
      image:
        "https://media.istockphoto.com/id/1176789549/photo/handsome-gentleman-downtown.jpg?s=612x612&w=0&k=20&c=ay4JQ4nu09orMCyWSY4AiZ0VZKYs29_zDXvqREG9lgg=",
    },
    {
      id: 8,
      name: "Classic Denim Jacket",
      collection: "Outerwear",
      price: "₹3,499",
      image:
        "https://media.istockphoto.com/id/487808742/photo/fashionable-handsome-man-isolated-on-yellow-wall.jpg?s=612x612&w=0&k=20&c=89EO54bUlwzy2jukxK7aFnxdE-ESJSfbUSqcbfKv03E=",
    },
  ];

  return (
    <section className="bg-[#f5f5f5] py-24 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-[2px] w-6 bg-[#ff4500]"></span>
            <span className="text-[#ff4500] text-xs font-black uppercase tracking-[0.3em]">
              Best Sellers
            </span>
            <span className="h-[2px] w-6 bg-[#ff4500]"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A0033]">
            Trending <span className="text-[#ff4500]">Styles</span>
          </h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group animate-in fade-in zoom-in-95 duration-500 bg-white rounded-[2.5rem] p-4 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_50px_rgba(26,0,51,0.12)] overflow-hidden transition-all"
            >
              {/* Image Frame (Hero-Style like your reference) */}
              <div
                className="relative aspect-[4/5] rounded-[2rem] border-[8px] border-[#f5f5f5] overflow-hidden mb-6"
                style={{
                  backgroundImage: `url(${product.image})`,
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }}
              >
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#1a0033]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <button className="bg-white text-[#1A0033] px-6 py-2 rounded-xl font-bold text-xs transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    Quick View
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="px-2">
                <p className="text-[10px] text-[#ff4500] font-black uppercase tracking-widest mb-1">
                  {product.collection}
                </p>

                <h3 className="text-lg font-bold text-[#1A0033] mb-1">
                  {product.name}
                </h3>

                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-[#ff4500]">
                    {product.price}
                  </span>

                  <div className="h-8 w-8 rounded-full bg-[#1a0033]/5 flex items-center justify-center group-hover:bg-[#ff4500] group-hover:text-white transition-colors cursor-pointer">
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

export default FeatureSection;
