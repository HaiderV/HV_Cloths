import React, { useEffect, useState } from "react";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase"; // adjust path if needed
import DisplayCard from "./displayCards";

let cachedFeatureProducts = null;

const FeatureSection = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const handleProductClick = (product) => {
    sessionStorage.setItem("homeScroll", window.scrollY);
    navigate(`/product/${product.id}`, {
      state: {
        product,
      },
    });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      if (cachedFeatureProducts) {
        setProducts(cachedFeatureProducts);
        return;
      }

      try {
        const q = query(collection(db, "products"), limit(8));
        const querySnapshot = await getDocs(q);

        const productsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProducts(productsData);
        cachedFeatureProducts = productsData;
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="bg-[#f5f5f5] py-24 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {products.map((product) => (
            <DisplayCard 
              key={product.id} 
              product={product} 
              onClick={() => handleProductClick(product)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
