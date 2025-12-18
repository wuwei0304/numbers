import React, { useState, useEffect } from 'react';
import { playTextToSpeech } from '../services/geminiService';

interface StageThreeProps {
  number: number;
  onBack: () => void;
}

export const StageThree: React.FC<StageThreeProps> = ({ number, onBack }) => {
  const [gameMode, setGameMode] = useState<'FIND' | 'SONG'>('FIND');
  const [score, setScore] = useState(0);
  const [gridItems, setGridItems] = useState<{id: number, val: number, isTarget: boolean}[]>([]);

  useEffect(() => {
    generateGrid();
  }, [number, score]);

  const generateGrid = () => {
    // Generate 6 random numbers, ensuring at least one is the target
    const items = [];
    let hasTarget = false;
    for (let i = 0; i < 6; i++) {
      // 30% chance of target, or forced if last item and no target yet
      const isTarget = Math.random() < 0.3 || (i === 5 && !hasTarget);
      if (isTarget) hasTarget = true;

      const val = isTarget ? number : Math.floor(Math.random() * 9) + 1;
      // Ensure distractor is not target
      const finalVal = (!isTarget && val === number) ? (val === 9 ? 8 : val + 1) : val;

      items.push({
        id: i,
        val: finalVal,
        isTarget: finalVal === number
      });
    }
    setGridItems(items);
  };

  const handleGridClick = (isTarget: boolean) => {
    if (isTarget) {
      setScore(s => s + 1);
      playTextToSpeech(`You found ${number}!`);
    } else {
      playTextToSpeech("Try again.");
    }
  };

  const playSong = () => {
    const rhyme = `${number} little fingers, ${number} little fingers, tap tap tap. Point your finger up, point your finger down. Put it on your nose. ${number}!`;
    playTextToSpeech(rhyme, 'Kore');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 max-w-4xl mx-auto">
      <div className="flex gap-4 mb-8">
        <button 
          onClick={() => setGameMode('FIND')}
          className={`px-6 py-2 rounded-full font-bold ${gameMode === 'FIND' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600'}`}
        >
          Find "{number}"
        </button>
        <button 
          onClick={() => setGameMode('SONG')}
          className={`px-6 py-2 rounded-full font-bold ${gameMode === 'SONG' ? 'bg-pink-500 text-white' : 'bg-white text-gray-600'}`}
        >
          Song
        </button>
      </div>

      {gameMode === 'FIND' && (
        <div className="animate-fade-in w-full flex flex-col items-center">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">Tap all the {number}'s!</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {gridItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleGridClick(item.isTarget)}
                className="w-32 h-32 bg-white rounded-2xl shadow-lg border-b-8 border-gray-200 active:border-b-0 active:translate-y-2 transition-all flex items-center justify-center text-6xl font-black text-gray-700 hover:text-blue-500"
              >
                {item.val}
              </button>
            ))}
          </div>
          <div className="mt-8 text-xl font-bold text-gray-500">
            Score: {score}
          </div>
        </div>
      )}

      {gameMode === 'SONG' && (
        <div className="animate-fade-in text-center bg-white p-8 rounded-3xl shadow-xl border-4 border-pink-200">
          <h2 className="text-3xl font-bold text-pink-600 mb-4">Sing & Move!</h2>
          <div className="text-6xl mb-6 font-black text-pink-500">{number}</div>
          <p className="text-xl mb-8 leading-relaxed text-gray-600 max-w-md">
            "{number} little fingers,<br/>
            {number} little fingers,<br/>
            Tap tap tap!"
          </p>
          <button 
            onClick={playSong}
            className="w-full py-4 bg-pink-500 text-white rounded-xl font-bold text-xl shadow-lg hover:bg-pink-600 active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <span>🎵</span> Play Song
          </button>
        </div>
      )}

      <button onClick={onBack} className="mt-12 px-6 py-3 rounded-full bg-gray-200 text-gray-700 font-bold hover:bg-gray-300 transition">
        Back
      </button>
    </div>
  );
};
