import React from 'react';
import { AppStage } from '../types';
import { NUMBER_CONFIGS } from '../data/numberData';

interface MainMenuProps {
  activeNumber: number;
  onSelectStage: (stage: AppStage) => void;
  onBack: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ activeNumber, onSelectStage, onBack }) => {
  const config = NUMBER_CONFIGS[activeNumber];

  return (
    <div className="flex flex-col items-center min-h-[85vh]">
      {/* Top Navigation Bar - Explicitly separated from centered content */}
      <div className="w-full max-w-4xl flex justify-start mb-4 md:mb-8">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 px-5 py-2.5 bg-white rounded-full text-gray-600 font-bold shadow-sm border-2 border-transparent hover:border-blue-200 hover:text-blue-600 hover:shadow-md transition-all active:scale-95 z-20"
          aria-label="Back to number selection"
        >
          <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
          <span>Pick a Number</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col items-center justify-center flex-grow w-full space-y-10 max-w-4xl">
        <div className="text-center space-y-2">
          <h1 className="text-5xl md:text-7xl font-black text-yellow-500 drop-shadow-sm tracking-tight">
            Number <span className={`${config.color} drop-shadow-md`}>{activeNumber}</span> Buddy
          </h1>
          <p className="text-gray-500 text-xl font-medium">Let's learn {config.word}!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <MenuCard 
            title="See It" 
            subtitle={`Count to ${activeNumber}`}
            icon="👀" 
            color="bg-blue-100 border-blue-400 hover:bg-blue-200"
            onClick={() => onSelectStage(AppStage.PERCEPTION)}
          />
          <MenuCard 
            title="Write It" 
            subtitle={`Draw the ${activeNumber}`}
            icon="✏️" 
            color="bg-purple-100 border-purple-400 hover:bg-purple-200"
            onClick={() => onSelectStage(AppStage.TRACING)}
          />
          <MenuCard 
            title="Play It" 
            subtitle="Games & Songs"
            icon="🎮" 
            color="bg-pink-100 border-pink-400 hover:bg-pink-200"
            onClick={() => onSelectStage(AppStage.GAMES)}
          />
        </div>
      </div>
    </div>
  );
};

const MenuCard: React.FC<{ title: string, subtitle: string, icon: string, color: string, onClick: () => void }> = ({ 
  title, subtitle, icon, color, onClick 
}) => (
  <button 
    onClick={onClick}
    className={`
      ${color} border-b-8 active:border-b-0 active:translate-y-2
      rounded-3xl p-6 flex flex-col items-center justify-center text-center
      transition-all duration-200 h-64 shadow-lg group w-full
    `}
  >
    <span className="text-7xl mb-6 transform group-hover:scale-110 transition-transform duration-300 inline-block">{icon}</span>
    <h3 className="text-3xl font-black text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-700 font-bold text-lg opacity-80">{subtitle}</p>
  </button>
);
