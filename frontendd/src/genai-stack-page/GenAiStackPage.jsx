import React, { useState } from 'react';

// Icon Components
const User = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const Database = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5v14a9 3 0 0 0 18 0V5"/>
    <path d="M3 12a9 3 0 0 0 18 0"/>
  </svg>
);

const Sparkles = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/>
    <path d="M19 3l.5 1.5L21 5l-1.5.5L19 7l-.5-1.5L17 5l1.5-.5L19 3z"/>
    <path d="M5 3l.5 1.5L7 5l-1.5.5L5 7l-.5-1.5L3 5l1.5-.5L5 3z"/>
  </svg>
);

const Globe = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" x2="22" y1="12" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const OutputIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M9 12h6m-3-3v6"/>
  </svg>
);

const ChevronDown = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6,9 12,15 18,9"/>
  </svg>
);

const Play = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="5,3 19,12 5,21"/>
  </svg>
);

const MessageCircle = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const Plus = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" x2="12" y1="5" y2="19"/>
    <line x1="5" x2="19" y1="12" y2="12"/>
  </svg>
);

const Minus = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" x2="19" y1="12" y2="12"/>
  </svg>
);

const Save = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17,21 17,13 7,13 7,21"/>
    <polyline points="7,3 7,8 15,8"/>
  </svg>
);

const List = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="8" x2="21" y1="6" y2="6"/>
    <line x1="8" x2="21" y1="12" y2="12"/>
    <line x1="8" x2="21" y1="18" y2="18"/>
    <line x1="3" x2="3.01" y1="6" y2="6"/>
    <line x1="3" x2="3.01" y1="12" y2="12"/>
    <line x1="3" x2="3.01" y1="18" y2="18"/>
  </svg>
);

const GripVertical = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="12" r="1"/>
    <circle cx="9" cy="5" r="1"/>
    <circle cx="9" cy="19" r="1"/>
    <circle cx="15" cy="12" r="1"/>
    <circle cx="15" cy="5" r="1"/>
    <circle cx="15" cy="19" r="1"/>
  </svg>
);

const Settings = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1m6-5.5L5.5 7.5m13 9L17 18m.5-11.5L16 8m-8 8l-1.5 1.5"/>
  </svg>
);

// Connection Line Component
const ConnectionLine = ({ start, end, label, color = '#3b82f6' }) => {
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  
  // Create curved path
  const controlPointOffset = 100;
  const controlX1 = start.x + controlPointOffset;
  const controlY1 = start.y;
  const controlX2 = end.x - controlPointOffset;
  const controlY2 = end.y;
  
  const pathD = `M ${start.x} ${start.y} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${end.x} ${end.y}`;
  
  return (
    <g>
      <path
        d={pathD}
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeDasharray="5,5"
        opacity="0.6"
      />
      {label && (
        <text
          x={midX}
          y={midY - 10}
          textAnchor="middle"
          className="text-xs fill-gray-600 font-medium"
        >
          {label}
        </text>
      )}
      {/* Arrow at end */}
      <polygon
        points={`${end.x-8},${end.y-4} ${end.x},${end.y} ${end.x-8},${end.y+4}`}
        fill={color}
        opacity="0.6"
      />
    </g>
  );
};

// Main GenAiStackPage component
const GenAiStackPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">GenAI Stack Page</h1>
      <p>Welcome to the GenAI Stack Page. This is a placeholder component.</p>
    </div>
  );
};

export default GenAiStackPage;

// Component Card with better styling
const ComponentCard = ({ id, title, icon, position, children, onDragEnd, inputNodes = [], outputNodes = [], className = "" }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    setIsDragging(true);
    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const canvas = document.getElementById('canvas-container');
    const canvasRect = canvas.getBoundingClientRect();
    
    const newX = e.clientX - canvasRect.left - dragOffset.x;
    const newY = e.clientY - canvasRect.top - dragOffset.y;
    
    onDragEnd(id, { x: Math.max(0, newX), y: Math.max(0, newY) });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  return (
    <div
      className={`absolute bg-white rounded-lg shadow-lg border border-gray-200 min-w-80 max-w-96 ${className}`}
      style={{
        left: position.x,
        top: position.y,
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
        </div>
        <Settings size={16} className="text-gray-400" />
      </div>
      
      {/* Content */}
      <div className="p-4">
        {children}
      </div>
      
      {/* Input nodes */}
      {inputNodes.map((node, index) => (
        <div
          key={`input-${node.id}`}
          className="absolute w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"
          style={{
            left: -6,
            top: 50 + (index * 30)
          }}
          title={node.label}
        />
      ))}
      
      {/* Output nodes */}
      {outputNodes.map((node, index) => (
        <div
          key={`output-${node.id}`}
          className="absolute w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm"
          style={{
            right: -6,
            top: 50 + (index * 30)
          }}
          title={node.label}
        />
      ))}
    </div>
  );
};

// Specific Component Implementations
const UserQueryComponent = ({ position, onDragEnd }) => (
  <ComponentCard
    id="user-query"
    title="User Query"
    icon={<User size={16} />}
    position={position}
    outputNodes={[{ id: 'query', label: 'Query' }]}
    onDragEnd={onDragEnd}
  >
    <p className="text-gray-600 mb-3 text-sm">Enter point for queries</p>
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-2">Query</label>
      <textarea
        placeholder="Write your query here"
        className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        rows="3"
      />
    </div>
  </ComponentCard>
);

const KnowledgeBaseComponent = ({ position, onDragEnd }) => (
  <ComponentCard
    id="knowledge-base"
    title="Knowledge Base"
    icon={<Database size={16} />}
    position={position}
    inputNodes={[{ id: 'query', label: 'Query' }]}
    outputNodes={[{ id: 'context', label: 'Context' }]}
    onDragEnd={onDragEnd}
  >
    <p className="text-gray-600 mb-3 text-sm">Let LLM search info in your file</p>
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-2">File for Knowledge Base</label>
      <div className="flex items-center justify-between border border-gray-300 rounded-md p-2 bg-white hover:bg-gray-50">
        <span className="text-gray-800 text-sm">AIPlanet_file.Pdf</span>
        <ChevronDown size={16} className="text-gray-500" />
      </div>
    </div>
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-2">Embedding Model</label>
      <div className="flex items-center justify-between border border-gray-300 rounded-md p-2 bg-white hover:bg-gray-50">
        <span className="text-gray-800 text-sm">text-embedding-3-large</span>
        <ChevronDown size={16} className="text-gray-500" />
      </div>
    </div>
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-2">API Key</label>
      <input
        type="password"
        value="***********"
        readOnly
        className="w-full border border-gray-300 rounded-md p-2 bg-gray-50 text-gray-800 text-sm"
      />
    </div>
  </ComponentCard>
);

const LLMComponent = ({ position, onDragEnd }) => (
  <ComponentCard
    id="llm-openai"
    title="LLM (OpenAI)"
    icon={<Sparkles size={16} />}
    position={position}
    inputNodes={[{ id: 'query', label: 'Query' }, { id: 'context', label: 'Context' }]}
    outputNodes={[{ id: 'output', label: 'Output' }]}
    onDragEnd={onDragEnd}
  >
    <p className="text-gray-600 mb-3 text-sm">Run a query with OpenAI LLM</p>
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-2">Model</label>
      <div className="flex items-center justify-between border border-gray-300 rounded-md p-2 bg-white hover:bg-gray-50">
        <span className="text-gray-800 text-sm">GPT 4o- Mini</span>
        <ChevronDown size={16} className="text-gray-500" />
      </div>
    </div>
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-2">API Key</label>
      <input
        type="password"
        value="***********"
        readOnly
        className="w-full border border-gray-300 rounded-md p-2 bg-gray-50 text-gray-800 text-sm"
      />
    </div>
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-2">Prompt</label>
      <textarea
        readOnly
        className="w-full border border-gray-300 rounded-md p-2 bg-gray-50 text-gray-800 text-xs resize-none"
        rows="4"
        value={`You are a helpful PDF assistant. Use web search if the PDF lacks context\nCONTEXT: {context}\nUser Query: {query}`}
      />
    </div>
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-2">Temperature</label>
      <input
        type="number"
        value="0.75"
        readOnly
        className="w-full border border-gray-300 rounded-md p-2 bg-gray-50 text-gray-800 text-sm"
      />
    </div>
    <div className="flex items-center justify-between mb-3">
      <label className="text-xs font-medium text-gray-700">WebSearch Tool</label>
      <div className="relative">
        <input type="checkbox" checked readOnly className="sr-only" />
        <div className="w-10 h-6 bg-green-400 rounded-full relative">
          <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
        </div>
      </div>
    </div>
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-2">SERF API</label>
      <input
        type="password"
        value="***********"
        readOnly
        className="w-full border border-gray-300 rounded-md p-2 bg-gray-50 text-gray-800 text-sm"
      />
    </div>
  </ComponentCard>
);

const OutputComponent = ({ position, onDragEnd }) => (
  <ComponentCard
    id="output-node"
    title="Output"
    icon={<OutputIcon size={16} />}
    position={position}
    inputNodes={[{ id: 'output', label: 'Output' }]}
    onDragEnd={onDragEnd}
  >
    <p className="text-gray-600 mb-3 text-sm">Output of the result nodes as text</p>
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-2">Output Text</label>
      <textarea
        placeholder="Output will be generated based on query"
        readOnly
        className="w-full border border-gray-300 rounded-md p-2 bg-gray-50 text-gray-800 text-sm resize-none"
        rows="4"
      />
    </div>
  </ComponentCard>
);

const ChatModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div className="bg-white w-full max-w-4xl h-[85%] rounded-lg shadow-lg flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
            <div className="w-6 h-6 bg-green-500 text-white flex items-center justify-center rounded text-xs font-bold">
              ai
            </div>
            GenAI Stack Chat
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-xl font-bold">
            ×
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
          <div className="text-xl font-medium text-gray-800 mb-2">GenAI Stack Chat</div>
          <div className="text-gray-500">Start a conversation to test your stack</div>
        </div>

        {/* Footer */}
        <div className="border-t p-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Send a message"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="text-blue-500 hover:text-blue-700">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

