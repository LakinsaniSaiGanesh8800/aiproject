import React, { useState, useEffect } from "react";
import TopNav from "../Home/TopNav";
import StackCard from "./StackCard";
import CreateStackModal from "./CreateStackModal";
import { useNavigate } from "react-router-dom";
import { fetchWorkflows } from "../api";

const StacksPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [workflows, setWorkflows] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleStackClick = (stackTitle) => {
    navigate(`/genai-stack`);
  };

  useEffect(() => {
    async function loadWorkflows() {
      try {
        const data = await fetchWorkflows();
        setWorkflows(data);
        setError(null);
      } catch (err) {
        setError("Failed to fetch workflows from backend");
      }
    }
    loadWorkflows();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold text-gray-800">My Stacks</h1>
          <button
            onClick={() => setModalOpen(true)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            + New Stack
          </button>
        </div>
        <hr className="mb-8 border-gray-300" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflows.map((workflow) => (
            <StackCard
              key={workflow.id}
              title={workflow.name}
              description={workflow.description}
              onClick={() => handleStackClick(workflow.name)}
            />
          ))}
        </div>
        {error && <p className="text-red-500 mt-4">{error}</p>}
      </div>

      {modalOpen && <CreateStackModal onClose={() => setModalOpen(false)} />}
    </div>
  );
};

export default StacksPage;
