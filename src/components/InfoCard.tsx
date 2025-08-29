'use client';

import { FiX } from 'react-icons/fi';
import { ReactNode } from 'react';

interface InfoCardProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

const InfoCard = ({ title, onClose, children }: InfoCardProps) => {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-gray-900 border border-gray-700 rounded-xl shadow-2xl w-11/12 max-w-lg p-6 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="p-1 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <FiX size={24} />
          </button>
        </div>
        
        <div className="mt-4 text-gray-300">
          {children}
        </div>
      </div>
    </div>
  );
};

export default InfoCard;