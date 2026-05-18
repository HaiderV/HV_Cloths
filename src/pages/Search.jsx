import React, { useState, useEffect, useCallback, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faTimes } from "@fortawesome/free-solid-svg-icons";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import DisplayCard from "../Components/displayCards";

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

const globalSearchCache = {};
let globalAllProductsCache = null;

const Search = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const [mainCategory, setMainCategory] = useState("Clothing");
  const [subCategory, setSubCategory] = useState("Men");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Controls how many products are rendered to the DOM
  const [visibleCount, setVisibleCount] = useState(20);
  const loaderRef = useRef(null);

  const currentFilter = categoryStructure[mainCategory]?.[subCategory] || { field: "gender", value: "Men" };

  // ---------------- FETCH CATEGORY PRODUCTS ----------------
  const fetchProducts = useCallback(async () => {
    const filter = categoryStructure[mainCategory]?.[subCategory];
    if (!filter) return;

    try {
      setLoading(true);
      const q = query(
        collection(db, "products"),
        where(filter.field, "==", filter.value),
      );

      const querySnapshot = await getDocs(q);
      const fetchedProducts = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(fetchedProducts);
      globalSearchCache[`${mainCategory}-${subCategory}`] = fetchedProducts;
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [mainCategory, subCategory]);

  const handleClear = () => {
    setSearchTerm("");
    if (isSearching) {
      setIsSearching(false);
      const cacheKey = `${mainCategory}-${subCategory}`;
      if (globalSearchCache[cacheKey]) {
        setProducts(globalSearchCache[cacheKey]);
      } else {
        setProducts([]);
        fetchProducts();
      }
    }
  };

  const handleSearchSubmit = async () => {
    if (!searchTerm.trim()) {
      handleClear();
      return;
    }

    setIsSearching(true);
    setLoading(true);
    setProducts([]);
    setVisibleCount(20);

    try {
      if (!globalAllProductsCache) {
        const q = query(collection(db, "products"));
        const querySnapshot = await getDocs(q);
        globalAllProductsCache = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
      }

      const searchWords = searchTerm.toLowerCase().trim().split(" ");

      const filteredProducts = globalAllProductsCache.filter((product) => {
        const searchableText = `
          ${product.productDisplayName || ""}
          ${product.articleType || ""}
          ${product.baseColour || ""}
          ${product.gender || ""}
          ${product.usage || ""}
          ${product.season || ""}
          ${product.subCategory || ""}
        `.toLowerCase();

        return searchWords.every((word) => searchableText.includes(word));
      });

      setProducts(filteredProducts);
    } catch (error) {
      console.error("Error searching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
  };

  // ---------------- CATEGORY CHANGE LOGIC ----------------
  useEffect(() => {
    const firstSubCategory = Object.keys(categoryStructure[mainCategory])[0];
    setSubCategory(firstSubCategory);
  }, [mainCategory]);

  useEffect(() => {
    if (isSearching) return;

    const cacheKey = `${mainCategory}-${subCategory}`;
    setVisibleCount(20); // Reset rendered count on category change

    if (globalSearchCache[cacheKey]) {
      setProducts(globalSearchCache[cacheKey]);
    } else {
      setProducts([]);
      fetchProducts();
    }
  }, [subCategory, mainCategory, fetchProducts, isSearching]);

  // ---------------- INFINITE SCROLL OBSERVER ----------------
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // When the loader div comes into view, increase the visible count
        if (entries[0].isIntersecting && products.length > visibleCount) {
          setVisibleCount((prev) => prev + 20);
        }
      },
      { rootMargin: "400px" },
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [loaderRef, products.length, visibleCount]);

  // ---------------- PRODUCT NAVIGATION ----------------
  const handleProductClick = (product) => {
    sessionStorage.setItem("homeScroll", window.scrollY);
    navigate(`/product/${product.id}`, {
      state: {
        product,
      },
    });
  };

  // Only render up to visibleCount to prevent lag
  const visibleProducts = products.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 pt-12 md:p-12">
      <div
        className="max-w-7xl mx-auto"
        style={{
          minHeight: `${Math.ceil(products.length / 4) * 520}px`,
        }}
      >
        {/* Search Bar Container */}
        <div className="max-w-4xl mx-auto relative group mb-8 md:mb-12">
          <div className="flex items-center bg-white rounded-xl md:rounded-2xl shadow-[0_10px_30px_-10px_rgba(26,0,51,0.15)] border-2 border-transparent focus-within:border-[#ff4500] transition-all duration-300">
            <div className="pl-4 md:pl-6 text-gray-400 flex-shrink-0">
              <FontAwesomeIcon icon={faSearch} className="text-sm md:text-lg" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search for hoodies, denim, sneakers..."
              className="w-full py-3 md:py-5 px-3 md:px-4 text-[#1a0033] bg-transparent outline-none text-sm md:text-lg placeholder:text-gray-300"
            />
            <div className="flex items-center pr-2 md:pr-3 gap-1 md:gap-2 flex-shrink-0">
              {searchTerm && (
                <button
                  onClick={handleClear}
                  className="p-2 md:p-3 text-gray-400 hover:text-[#ff4500] transition-colors"
                  aria-label="Clear search"
                >
                  <FontAwesomeIcon icon={faTimes} className="text-sm md:text-base" />
                </button>
              )}
              <button
                onClick={handleSearchSubmit}
                className="bg-[#ff4500] hover:bg-[#e63e00] text-white px-4 md:px-8 py-2 md:py-3 rounded-lg md:rounded-xl font-bold text-xs md:text-base shadow-lg shadow-[#ff4500]/20 transition-all active:scale-95 whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* CATEGORY TABS (HIDDEN WHEN SEARCHING) */}
        {!isSearching && (
          <>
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
          </>
        )}

        {/* SEARCH RESULTS HEADER */}
        {isSearching && !loading && (
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#1A0033]">
              Search Results for{" "}
              <span className="text-[#ff4500]">"{searchTerm}"</span>
            </h2>
            <p className="text-gray-500 mt-2">
              {products.length} products found
            </p>
          </div>
        )}

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {visibleProducts.map((product) => (
            <DisplayCard 
              key={product.id} 
              product={product} 
              onClick={() => handleProductClick(product)} 
            />
          ))}
        </div>

        {/* LOADING INDICATORS */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="w-12 h-12 border-4 border-[#1a0033]/10 border-t-[#ff4500] rounded-full animate-spin"></div>
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-pulse">
            <div className="text-5xl mb-4">😕</div>
            <h3 className="text-2xl font-bold text-[#1A0033] mb-2">
              No products found
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              We couldn't find any products in this category.
            </p>
          </div>
        )}

        {/* INVISIBLE LOADER DIV FOR INFINITE SCROLL */}
        {!loading && products.length > visibleCount && (
          <div
            ref={loaderRef}
            className="h-20 w-full flex justify-center items-center mt-8"
          >
            <div className="w-8 h-8 border-4 border-gray-200 border-t-gray-400 rounded-full animate-spin"></div>
          </div>
        )}

        {!loading && products.length > 0 && products.length <= visibleCount && (
          <div className="text-center text-gray-400 mt-12 font-medium">
            You've seen all {products.length} products in this category.
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
