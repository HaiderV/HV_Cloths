import React, { useEffect, useState, useCallback } from "react";
import {
  collection,
  getDocs,
  limit,
  query,
  where,
  startAfter,
} from "firebase/firestore";

import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import DisplayCard from "./displayCards";

const globalCategoryCache = {};

const CategoryProductSection = () => {
  const navigate = useNavigate();

  // ---------------- CATEGORY STRUCTURE ----------------

  const categoryStructure = {
    Clothing: {
      Men: { field: "gender", value: "Men" },
      Women: { field: "gender", value: "Women" },
      Casual: { field: "usage", value: "Casual" },
      Winter: { field: "season", value: "Winter" },
      Ethnic: { field: "usage", value: "Ethnic" },
    },

    Footwear: {
      Casual: { field: "articleType", value: "Casual Shoes" },
      Sports: { field: "articleType", value: "Sports Shoes" },
      Sandals: { field: "articleType", value: "Sandals" },
      Formal: { field: "articleType", value: "Formal Shoes" },
    },

    Accessories: {
      Bags: { field: "subCategory", value: "Bags" },
      Watches: { field: "articleType", value: "Watches" },
      Jewellery: { field: "subCategory", value: "Jewellery" },
      Belts: { field: "articleType", value: "Belts" },
    },

    Beauty: {
      Makeup: { field: "subCategory", value: "Makeup" },
      Skincare: { field: "subCategory", value: "Skin" },
      Fragrance: { field: "subCategory", value: "Fragrance" },
      Grooming: { field: "subCategory", value: "Grooming" },
    },

    "Innerwear & Sports": {
      Innerwear: { field: "masterCategory", value: "Innerwear" },
      Lounge: { field: "usage", value: "Lounge" },
      Sportswear: { field: "usage", value: "Sports" },
      Swimwear: { field: "articleType", value: "Swimwear" },
    },
  };

  // ---------------- STATES ----------------

  const [mainCategory, setMainCategory] = useState("Clothing");

  const [subCategory, setSubCategory] = useState("Men");

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);

  const [lastDoc, setLastDoc] = useState(null);

  const [hasMore, setHasMore] = useState(true);

  // ---------------- CURRENT FILTER ----------------

  const currentFilter = categoryStructure[mainCategory]?.[subCategory] || { field: "gender", value: "Men" };

  // ---------------- FETCH PRODUCTS ----------------

  const fetchProducts = useCallback(
    async (reset = false) => {
      const filter = categoryStructure[mainCategory]?.[subCategory];
      if (!filter) return;

      try {
        setLoading(true);

        const productsRef = collection(db, "products");

        let q;

        if (reset || !lastDoc) {
          q = query(
            productsRef,
            where(filter.field, "==", filter.value),
            limit(50),
          );
        } else {
          q = query(
            productsRef,
            where(filter.field, "==", filter.value),
            startAfter(lastDoc),
            limit(50),
          );
        }

        const querySnapshot = await getDocs(q);

        const fetchedProducts = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];

        setLastDoc(lastVisible);

        const moreAvailable = querySnapshot.docs.length >= 50;
        setHasMore(moreAvailable);

        const cacheKey = `${mainCategory}-${subCategory}`;

        if (reset) {
          setProducts(fetchedProducts);
          globalCategoryCache[cacheKey] = {
            products: fetchedProducts,
            lastDoc: lastVisible,
            hasMore: moreAvailable,
          };
        } else {
          setProducts((prev) => {
            const newProducts = [...prev, ...fetchedProducts];
            globalCategoryCache[cacheKey] = {
              products: newProducts,
              lastDoc: lastVisible,
              hasMore: moreAvailable,
            };
            return newProducts;
          });
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    },
    [lastDoc, mainCategory, subCategory],
  );

  // ---------------- MAIN CATEGORY CHANGE ----------------

  useEffect(() => {
    const firstSubCategory = Object.keys(categoryStructure[mainCategory])[0];

    setSubCategory(firstSubCategory);
  }, [mainCategory]);

  // ---------------- SUB CATEGORY CHANGE ----------------

  useEffect(() => {
    const cacheKey = `${mainCategory}-${subCategory}`;
    if (globalCategoryCache[cacheKey]) {
      setProducts(globalCategoryCache[cacheKey].products);
      setLastDoc(globalCategoryCache[cacheKey].lastDoc);
      setHasMore(globalCategoryCache[cacheKey].hasMore);
    } else {
      setProducts([]);
      setLastDoc(null);
      setHasMore(true);
      fetchProducts(true);
    }
  }, [subCategory, mainCategory, fetchProducts]);

  // ---------------- VIEW MORE ----------------

  const handleViewMore = () => {
    navigate(
      `/search?field=${currentFilter.field}&value=${currentFilter.value}`,
    );
  };

  // ---------------- PRODUCT PAGE ----------------

  const handleProductClick = (product) => {
    sessionStorage.setItem("homeScroll", window.scrollY);
    navigate(`/product/${product.id}`, {
      state: {
        product,
      },
    });
  };

  return (
    <section className="bg-[#f5f5f5] py-24 px-6 sm:px-12 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}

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

        {/* MAIN CATEGORY BUTTONS */}

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {Object.keys(categoryStructure).map((category) => (
            <button
              key={category}
              onClick={() => setMainCategory(category)}
              className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-300 ${
                mainCategory === category
                  ? "bg-[#1A0033] text-white shadow-xl shadow-[#1A0033]/20 scale-105"
                  : "bg-white text-[#1A0033]/50 hover:text-[#1A0033] hover:scale-105"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* SUBCATEGORY BUTTONS */}

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {Object.keys(categoryStructure[mainCategory]).map((sub) => (
            <button
              key={sub}
              onClick={() => setSubCategory(sub)}
              className={`px-6 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                subCategory === sub
                  ? "bg-[#ff4500] text-white shadow-lg shadow-[#ff4500]/30 scale-105"
                  : "bg-white text-[#1A0033]/70 hover:bg-gray-50 hover:scale-105"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {products.map((product) => (
            <DisplayCard 
              key={product.id} 
              product={product} 
              onClick={() => handleProductClick(product)} 
            />
          ))}
        </div>

        {/* EMPTY STATE */}

        {!loading && products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-pulse">
            <div className="text-5xl mb-4">😕</div>
            <h3 className="text-2xl font-bold text-[#1A0033] mb-2">
              No products found
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              We couldn't find any products in this category. Try exploring other collections!
            </p>
          </div>
        )}

        {/* LOADING */}

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="w-12 h-12 border-4 border-[#1a0033]/10 border-t-[#ff4500] rounded-full animate-spin"></div>
          </div>
        )}

        {/* VIEW MORE */}

        {!loading && products.length > 0 && hasMore && (
          <div className="flex justify-center mt-16">
            <button
              onClick={handleViewMore}
              className="px-10 py-4 rounded-2xl bg-[#1A0033] text-white font-bold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-[#1A0033]/30"
            >
              View More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryProductSection;
