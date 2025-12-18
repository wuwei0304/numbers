import React, { useState, useEffect } from 'react';
import { playTextToSpeech } from '../services/geminiService';
import { ITEMS } from '../data/numberData';

interface StageOneProps {
  number: number;
  onBack: () => void;
}

export const StageOne: React.FC<StageOneProps> = ({ number, onBack }) => {
  const [itemIndex, setItemIndex] = useState(0);
  const [count, setCount] = useState(0); // How many items tapped so far
  const [animatingIndex, setAnimatingIndex] = useState<number | null>(null);

  const item = ITEMS[itemIndex];

  // Reset when number changes or item changes
  useEffect(() => {
    setCount(0);
    playTextToSpeech(`Can you find ${number} ${number === 1 ? item.name : item.plural}? Tap them to count!`);
  }, [number, itemIndex]);

  const handleTap = (index: number) => {
    if (index === count) {
      // Correct sequence
      const nextCount = count + 1;
      setCount(nextCount);
      setAnimatingIndex(index);
      
      // Audio
      if (nextCount === number) {
        playTextToSpeech(`${nextCount}! ${nextCount} ${nextCount === 1 ? item.name : item.plural}. Good job!`);
      } else {
        playTextToSpeech(`${nextCount}`);
      }

      setTimeout(() => setAnimatingIndex(null), 500);
    }
  };

  const nextItem = () => {
    setItemIndex((prev) => (prev + 1) % ITEMS.length);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-blue-600 mb-2">Count to {number}</h2>
        <p className="text-gray-500">Tap the {item.plural.toLowerCase()} one by one!</p>
      </div>

      <div className="flex flex-wrap gap-4 justify-center max-w-2xl mb-8">
        {Array.from({ length: number }).map((_, i) => (
          <button 
            key={i}
            onClick={() => handleTap(i)}
            disabled={i < count} // Disable already counted
            className={`
              relative transition-all duration-300 rounded-2xl border-4 shadow-md flex items-center justify-center
              ${item.color}
              ${animatingIndex === i ? 'scale-110 rotate-3 z-10' : 'hover:scale-105'}
              ${i < count ? 'opacity-50 grayscale' : 'opacity-100'}
              w-24 h-24 md:w-32 md:h-32
            `}
          >
             <span className="text-5xl md:text-6xl filter drop-shadow-sm">{item.emoji}</span>
             
             {/* Show Number after tapped */}
             {i < count && (
               <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-xl">
                 <span className={`text-4xl font-black ${item.textColor}`}>{i + 1}</span>
               </div>
             )}
          </button>
        ))}
      </div>

      <div className="text-2xl font-bold text-gray-700 h-12">
        {count === number ? (
          <span className="animate-bounce inline-block">
            That's <span className={`text-5xl ${item.textColor} mx-2 font-black`}>{number}</span> {number === 1 ? item.name : item.plural}!
          </span>
        ) : (
          <span className="text-gray-400">Tap {number - count} more...</span>
        )}
      </div>

      <div className="mt-12 flex gap-4">
        <button onClick={onBack} className="px-6 py-3 rounded-full bg-gray-200 text-gray-700 font-bold hover:bg-gray-300 transition">
          Back
        </button>
        {count === number && (
           <button onClick={nextItem} className="px-8 py-3 rounded-full bg-green-500 text-white font-bold shadow-lg hover:bg-green-600 transition animate-bounce">
             Try with {ITEMS[(itemIndex + 1) % ITEMS.length].emoji}
           </button>
        )}
      </div>
    </div>
  );
};
