import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faTimes } from "@fortawesome/free-solid-svg-icons";

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleClear = () => setSearchTerm("");

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 pt-12 md:p-12">
      <div className="max-w-4xl mx-auto">
        {/* Search Bar Container */}
        <div className="relative group">
          <div className="flex items-center bg-white rounded-2xl shadow-[0_10px_30px_-10px_rgba(26,0,51,0.15)] border-2 border-transparent focus-within:border-[#ff4500] transition-all duration-300">
            {/* Search Icon */}
            <div className="pl-6 text-gray-400">
              <FontAwesomeIcon icon={faSearch} className="text-lg" />
            </div>

            {/* Input Field */}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search HV_Cloths for hoodies, denim, sneakers..."
              className="w-full py-5 px-4 text-[#1a0033] bg-transparent outline-none text-lg placeholder:text-gray-300"
            />

            {/* Action Buttons */}
            <div className="flex items-center pr-3 gap-2">
              {searchTerm && (
                <button
                  onClick={handleClear}
                  className="p-3 text-gray-400 hover:text-[#ff4500] transition-colors"
                  aria-label="Clear search"
                >
                  <FontAwesomeIcon icon={faTimes} />
                </button>
              )}

              <button className="bg-[#ff4500] hover:bg-[#e63e00] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-[#ff4500]/20 transition-all active:scale-95">
                Search
              </button>
            </div>
          </div>

          {/* Quick Suggestions Dropdown */}
          {searchTerm.length > 2 && (
            <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
              <div className="p-4 border-b border-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                Quick Finds
              </div>
              <ul>
                {["Graphic Tees", "Oversized Hoodies", "Slim Fit Denim"].map(
                  (item) => (
                    <li
                      key={item}
                      className="px-6 py-4 hover:bg-[#1a0033] hover:text-white cursor-pointer flex items-center gap-4 transition-colors group/item"
                    >
                      <FontAwesomeIcon
                        icon={faSearch}
                        className="text-gray-300 group-hover/item:text-[#ff4500] text-sm"
                      />
                      <span className="font-medium">{item}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Trending Tags */}
        <div className="mt-8 flex flex-wrap gap-2 justify-center">
          {["Man", "Woman", "Summer", "Winter"].map((tag) => (
            <button
              key={tag}
              className="text-xs font-bold px-5 py-2 rounded-full bg-white border border-gray-100 hover:border-[#ff4500] hover:text-[#ff4500] text-[#1a0033] shadow-sm transition-all"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;
