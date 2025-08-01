const CreateStackCard = ({ onNewStack }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 max-w-sm w-full text-center border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900">Create New Stack</h2>
      <p className="text-sm text-gray-600 mt-2">
        Start building your generative AI apps with our essential tools and frameworks
      </p>
      <button
        onClick={onNewStack}
        className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium"
      >
        + New Stack
      </button>
    </div>
  );
};

export default CreateStackCard;
