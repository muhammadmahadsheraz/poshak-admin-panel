import React from 'react';
import { assets } from '../assets/assets';

const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center py-4 px-[4%] justify-between bg-gradient-to-br from-teal-400 to-blue-500 shadow-md">
      <img className="w-[max(10%,80px)]" src={assets.logo} alt="Logo" />
      <button
        onClick={() => setToken('')}
        className="bg-blue-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm hover:bg-blue-700 transition font-semibold shadow-md"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;