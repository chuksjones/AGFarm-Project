import React, { useState } from "react";
import { GiFarmTractor, GiFarmer } from "react-icons/gi";
import { IoPersonCircleOutline } from "react-icons/io5";
import { HiMiniShoppingCart } from "react-icons/hi2";
import { FiSearch, FiX } from "react-icons/fi";

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Searching:", searchTerm);
  };

  return (
    <nav className="w-full  bg-white   ">
      <div className="max-w-7xl mx-auto px-4 h-16   justify-between   flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-1 mr-20 text-green-600 font-bold text-xl whitespace-nowrap">
          <GiFarmer />
          AGFARM
          <GiFarmTractor />
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex  mr-20 items-center gap-6 text-sm text-gray-600">
          <a className="hover:text-green-600" href="#">About</a>
          <a className="hover:text-green-600" href="#">Products</a>
          <a className="hover:text-green-600" href="#">Crops</a>
          <a className="hover:text-green-600" href="#">Blog</a>
          <a className="hover:text-green-600" href="#">Contact</a>
        </div>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex-1 max-w-md mx-auto  justify-between hidden md:block"
        >
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products, crops..."
              className="w-full rounded-full border border-gray-300 pl-10 pr-10 py-2 text-sm
                         focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FiX />
              </button>
            )}
          </div>
        </form>

        {/* Icons */}
        <div className="flex items-center gap-4 text-gray-600 text-xl">
          <IoPersonCircleOutline className="cursor-pointer hover:text-green-600" />
          <HiMiniShoppingCart className="cursor-pointer hover:text-green-600" />
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-full border border-gray-300 pl-10 pr-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
