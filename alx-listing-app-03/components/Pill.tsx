import React from 'react';

interface PillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const Pill: React.FC<PillProps> = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border ${
        active ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
      } hover:bg-blue-500 hover:text-white transition`}
    >
      {label}
    </button>
  );
};

export default Pill;
