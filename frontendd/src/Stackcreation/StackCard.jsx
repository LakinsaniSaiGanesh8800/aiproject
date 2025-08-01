// StackCard.jsx
import React from "react";

const StackCard = ({ title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white p-6 rounded shadow hover:shadow-lg transition"
    >
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default StackCard;
