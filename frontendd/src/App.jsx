import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import your existing pages
import LandingPage from "./Home/LandingPage";
import StacksPage from "./Stackcreation/StacksPage";

// Import the new GenAI Stack page
// IMPORTANT: The filename on your disk MUST be 'GenAIStackPage.jsx' (capital A, capital I)
import GenAIStackPage from "./genai-stack-page/GenAiStackPage.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/stacks" element={<StacksPage />} />
        <Route path="/genai-stack" element={<GenAIStackPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

