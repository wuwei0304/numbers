import React from 'react';
import { NUMBER_CONFIGS } from '../data/numberData';

interface NumberSelectionProps {
  onSelectNumber: (num: number) => void;
}

export const NumberSelection: React.FC<NumberSelectionProps> = ({ onSelectNumber }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-blue-600 mb-2 drop-shadow-sm">
          Pick a Number!
        </h1>
        <p className="text-gray-500 text-lg">What do you want to learn today?</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl w-full">
        {Object.values(NUMBER_CONFIGS).map((config) => (
          <button
            key={config.value}
            onClick={() => onSelectNumber(config.value)}
            className={`
              aspect-square rounded-3xl shadow-lg border-b-8 active:border-b-0 active:translate-y-2
              flex flex-col items-center justify-center transition-all bg-white hover:bg-yellow-50
              ${config.color} border-gray-200
            `}
          >
            <span className="text-6xl font-black mb-2">{config.value}</span>
            <span className="text-lg font-bold text-gray-400 uppercase tracking-wider">{config.word}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
