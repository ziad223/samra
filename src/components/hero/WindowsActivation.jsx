// components/WindowsActivation.jsx
import React from 'react';
import { FaInfoCircle } from 'react-icons/fa';

const WindowsActivation = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/80 text-white py-2 px-4 flex justify-between items-center text-sm">
      <div className="flex items-center gap-2">
        <FaInfoCircle className="text-blue-400" />
        <span>Activate Windows</span>
      </div>
      <div>Go to Settings to activate Windows.</div>
    </div>
  );
};

export default WindowsActivation;