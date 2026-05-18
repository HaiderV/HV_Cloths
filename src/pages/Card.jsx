import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function HVProductCard({ data: propData }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart, getQuantity, incrementQuantity, decrementQuantity } = useCart();
  
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");

  const [productData, setProductData] = useState(propData || location.state?.product || null);
  const [loadingProduct, setLoadingProduct] = useState(!productData || !productData.baseColour);
  const isPage = !propData;

  useEffect(() => {
    // Reset product data when routing ID changes
    if (propData) {
      setProductData(propData);
      setLoadingProduct(!propData.baseColour);
    } else {
      const stateProduct = location.state?.product;
      if (stateProduct && stateProduct.id === id) {
        setProductData(stateProduct);
        setLoadingProduct(!stateProduct.baseColour);
      } else {
        setProductData(null);
        setLoadingProduct(true);
      }
    }
  }, [id, propData, location.state]);

  useEffect(() => {
    const fetchFullProduct = async () => {
      if (!id) {
        setLoadingProduct(false);
        return;
      }

      // Only fetch if we don't have productData or it's missing details like baseColour
      if (productData && productData.id === id && productData.baseColour) {
        setLoadingProduct(false);
        return;
      }

      try {
        setLoadingProduct(true);
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProductData({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error("Error fetching product details from Firestore:", error);
      } finally {
        setLoadingProduct(false);
      }
    };

    fetchFullProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, productData]);

  useEffect(() => {
    if (isPage) {
      window.scrollTo(0, 0);
    }
  }, [isPage, location.pathname]);

  const data = productData;

  if (loadingProduct || !data)
    return (
      <div className="max-w-[1500px] mx-auto my-12 p-4 grid grid-cols-1 md:grid-cols-12 gap-8 animate-pulse">
        <div className="md:col-span-5 aspect-[3/4] bg-gray-200 rounded" />
        <div className="md:col-span-4 space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-20 bg-gray-200 rounded" />
        </div>
        <div className="md:col-span-3 h-64 bg-gray-200 rounded" />
      </div>
    );

  const quantity = getQuantity(data.id);

  const {
    articleType,
    baseColour,
    gender,
    image,
    masterCategory,
    price,
    productDisplayName,
    season,
    subCategory,
    usage,
    year,
  } = data;

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

  // Amazon Layout Structure
  const content = (
    <div className="w-full max-w-[1500px] mx-auto bg-white p-4 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-sm text-gray-900">
      {/* COLUMN 1: Image Frame */}
      <div className="md:col-span-5 flex flex-col items-center">
        <div className="relative border border-gray-200 rounded w-full max-w-[450px] aspect-[3/4] overflow-hidden bg-gray-50 flex items-center justify-center group">
          <img
            src={image}
            alt={productDisplayName}
            className="w-full h-full object-contain object-center mix-blend-multiply"
            loading="eager"
          />
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="absolute top-4 right-4 p-2.5 bg-white border border-gray-200 text-gray-500 rounded-full shadow-xs hover:bg-gray-50 transition-all focus:outline-hidden"
            aria-label="Wishlist toggle"
          >
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
              className={`w-5 h-5 transition-colors duration-200 ${isWishlisted ? "fill-rose-600 stroke-rose-600" : "fill-none stroke-current stroke-2"}`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* COLUMN 2: Product Central Meta Data */}
      <div className="md:col-span-4 flex flex-col border-b md:border-b-0 pb-6 md:pb-0 border-gray-200">
        <div className="border-b border-gray-200 pb-3 mb-4">
          <span className="text-xs font-medium text-cyan-700 hover:text-orange-600 hover:underline cursor-pointer tracking-wide block mb-1">
            Brand: {masterCategory} {articleType}
          </span>
          <h1 className="text-xl md:text-2xl font-medium text-gray-900 leading-tight mb-2 tracking-tight">
            {productDisplayName}
          </h1>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-emerald-700 font-semibold">
              {usage} Wear Collection
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-600">{gender}'s Topwear</span>
          </div>
        </div>

        {/* Dynamic Attributes Map */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-gray-700 w-16">Colour:</span>
            <div className="flex items-center gap-2 px-3 py-1.5 border border-amber-600 bg-amber-50/20 rounded-md text-xs font-medium">
              <span
                className="w-3.5 h-3.5 rounded-full border border-gray-300 block shrink-0"
                style={{
                  backgroundColor:
                    baseColour.toLowerCase() === "blue"
                      ? "#2563eb"
                      : baseColour.toLowerCase(),
                }}
              />
              {baseColour}
            </div>
          </div>

          {["Apparel", "Footwear"].includes(masterCategory) && (
            <div>
              <span className="font-bold text-gray-700 block mb-2">
                Select Size:
              </span>
              <div className="flex gap-2 flex-wrap">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border text-xs font-medium rounded shadow-2xs transition-all ${
                      selectedSize === size
                        ? "border-amber-600 bg-amber-50/40 text-amber-900 font-bold ring-1 ring-amber-600"
                        : "border-gray-300 hover:bg-gray-50 bg-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Amazon Technical Specs Table */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 mb-2 text-base">
              Product Specifications
            </h3>
            <table className="w-full text-xs">
              <tbody>
                <tr className="bg-gray-50">
                  <td className="p-2 font-bold text-gray-600 w-1/3">
                    Category
                  </td>
                  <td className="p-2 text-gray-900">{subCategory}</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-gray-600">Style</td>
                  <td className="p-2 text-gray-900">{articleType}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 font-bold text-gray-600">Season</td>
                  <td className="p-2 text-gray-900">{season}</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-gray-600">Model Year</td>
                  <td className="p-2 text-gray-900">{year}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* COLUMN 3: Transaction Box Frame */}
      <div className="md:col-span-3">
        <div className="border border-gray-300 rounded-lg p-5 bg-white shadow-2xs">
          <div className="mb-4">
            <div className="flex items-start text-gray-900">
              <span className="text-sm font-medium pt-0.5">₹</span>
              <span className="text-3xl font-medium tracking-tight">
                {price.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes</p>
          </div>

          <div className="text-emerald-700 font-medium text-base mb-4">
            In Stock.
          </div>

          {/* Functional Call To Actions */}
          <div className="space-y-2.5">
            {quantity > 0 ? (
              <div className="w-full py-1.5 px-2 rounded-full border border-gray-300 bg-gray-50 flex items-center justify-between shadow-2xs">
                <button
                  onClick={() => decrementQuantity(data.id)}
                  className="w-8 h-8 rounded-full bg-white shadow-sm border border-gray-200 flex items-center justify-center text-gray-700 font-bold hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <span className="font-bold text-gray-900 text-sm">{quantity} in Cart</span>
                <button
                  onClick={() => incrementQuantity(data.id)}
                  className="w-8 h-8 rounded-full bg-amber-400 shadow-sm border border-amber-500 flex items-center justify-center text-black font-bold hover:bg-amber-500 transition-colors"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={() => addToCart(data)}
                className="w-full py-2.5 px-4 rounded-full font-medium text-xs shadow-2xs transition-all border bg-amber-400 hover:bg-amber-500 text-black border-amber-500"
              >
                Add to Cart
              </button>
            )}

            <button 
              onClick={() => {
                if (quantity === 0) {
                  addToCart(data);
                }
                navigate('/cart');
              }}
              className="w-full py-2.5 px-4 rounded-full font-medium text-xs shadow-2xs bg-amber-500 hover:bg-amber-600 text-black border border-amber-600 transition-all"
            >
              Buy Now
            </button>
          </div>

          {/* Secure transaction metrics */}
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://w3.org"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 text-gray-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0V10.5m-2.851 8.56A2 2 0 006.897 21h10.206a2 2 0 001.748-1.44l1.243-5.222a2 2 0 00-1.748-2.438H5.602a2 2 0 00-1.748 2.438L5.15 19.06z"
                />
              </svg>
              <span>Secure transaction</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Ships from and sold by{" "}
              <span className="text-cyan-700 font-medium">
                HV_Cloths Apparel India
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  if (isPage) {
    return (
      <div className="min-h-screen bg-white md:bg-gray-100 pt-6 md:pt-8 pb-12 px-4 md:px-6">
        <div className="max-w-[1500px] mx-auto mb-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full shadow-sm hover:bg-gray-50 hover:shadow-md transition-all font-medium text-sm w-fit"
          >
            <svg xmlns="http://w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back
          </button>
        </div>
        <div className="flex justify-center items-start">
          {content}
        </div>
      </div>
    );
  }

  return content;
}
