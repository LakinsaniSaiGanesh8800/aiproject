import React from "react";

const TopNav = () => {
  return (
    <header className="bg-white shadow-sm px-6 py-3 flex justify-between items-center">
      <div className="text-xl font-bold text-[#083344] flex items-center gap-2">
        <img src="/logo.svg" alt="logo" className="w-6 h-6" />
        GenAI Stack
      </div>
      <div className="w-8 h-8 rounded-full bg-purple-300 flex items-center justify-center text-sm font-medium text-white">
        S
      </div>
    </header>
  );
};

export default TopNav;
