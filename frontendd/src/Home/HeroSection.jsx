import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="text-center py-32 md:py-40 px-6 bg-[#083344] text-white">
      <h1 className="text-4xl md:text-5xl font-bold">
        Deploy <span className="text-yellow-400">GenAI Apps</span><br />
        in minutes, not months.
      </h1>
      <p className="mt-4 max-w-xl mx-auto text-lg text-gray-200">
        Integrate reliable, private and secure GenAI solutions within your enterprise environment
      </p>
      <div className="mt-6 space-x-4">
        <Link to="/stacks">
         <button className="bg-white text-[#083344] px-6 py-2 rounded-lg font-semibold hover:bg-gray-200">
          Get Started
          </button>
        </Link>
        <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg">
          Book Demo
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
