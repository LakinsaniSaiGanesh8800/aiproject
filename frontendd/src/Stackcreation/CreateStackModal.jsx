import React, { useState } from "react";

const CreateStackModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Enable button only if both fields are filled
  const isFormValid = name.trim() !== "" && description.trim() !== "";

  const handleCreate = () => {
    if (!isFormValid) return;
    console.log("Creating stack:", { name, description });
    onClose(); // or reset fields if needed
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white rounded-md shadow-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Create New Stack</h2>
          <button onClick={onClose} className="text-xl font-bold">×</button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              rows={4}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end mt-6 gap-2">
          <button
            className="px-4 py-2 rounded text-gray-700 hover:bg-gray-100"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            disabled={!isFormValid}
            className={`px-4 py-2 rounded text-white transition ${
              isFormValid
                ? "bg-green-600 hover:bg-green-700"
                : "bg-green-200 cursor-not-allowed"
            }`}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateStackModal;
