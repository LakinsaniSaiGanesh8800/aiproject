import React from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import Footer from "./Footer";

const LandingPage = () => {
  return (
    <div className="bg-[#083344] text-white">
      <Header />

      {/* Hero */}
      <HeroSection />

      {/* Footer wrapper with overlapping stats */}
      <div className="relative bg-white pt-24 pb-16">
        {/* Floating Stats: positioned to overlap top of white section */}
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-full px-4 max-w-5xl z-10">
          <StatsSection />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default LandingPage;
