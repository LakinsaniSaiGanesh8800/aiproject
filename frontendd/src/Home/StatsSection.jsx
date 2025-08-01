import React from "react";

const StatsSection = () => {
  return (
    <div className="bg-[#022c43] rounded-2xl shadow-lg flex flex-col md:flex-row justify-between items-center divide-y md:divide-y-0 md:divide-x divide-gray-600 w-full overflow-hidden">
      <div className="flex-1 text-center p-6">
        <h2 className="text-2xl font-bold text-white">20x</h2>
        <p className="text-sm text-gray-300">Faster time to market</p>
      </div>
      <div className="flex-1 text-center p-6">
        <h2 className="text-2xl font-bold text-white">upto 30x</h2>
        <p className="text-sm text-gray-300">Infra Cost Savings</p>
      </div>
      <div className="flex-1 text-center p-6">
        <h2 className="text-2xl font-bold text-white">10x</h2>
        <p className="text-sm text-gray-300">Productivity Gains</p>
      </div>
    </div>
  );
};

export default StatsSection;
