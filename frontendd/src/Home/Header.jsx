import React from "react";

const Header = () => {
  return (
    <header className="flex justify-between items-center px-8 py-5 bg-[#022c43] shadow-md text-white">
      <div className="text-2xl font-bold">AI Workflow Builder</div>
      <nav className="hidden md:flex space-x-6 text-sm">
        <a href="#products" className="hover:underline">Products</a>
        <a href="#models" className="hover:underline">Models</a>
        <a href="#solutions" className="hover:underline">Solutions</a>
        <a href="#community" className="hover:underline">Community</a>
      </nav>
      <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm">
        Contact Us
      </button>
    </header>
  );
};

export default Header;
