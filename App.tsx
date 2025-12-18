import React, { useState } from 'react';
import { MainMenu } from './components/MainMenu';
import { NumberSelection } from './components/NumberSelection';
import { StageOne } from './components/StageOne';
import { StageTwo } from './components/StageTwo';
import { StageThree } from './components/StageThree';
import { AppStage } from './types';

function App() {
  const [stage, setStage] = useState<AppStage>(AppStage.NUMBER_SELECT);
  const [activeNumber, setActiveNumber] = useState<number>(1);

  const handleNumberSelect = (num: number) => {
    setActiveNumber(num);
    setStage(AppStage.MENU);
  };

  return (
    <div className="min-h-screen bg-yellow-50 overflow-hidden relative selection:bg-yellow-200">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <main className="relative z-10 container mx-auto px-4 py-8">
        {stage === AppStage.NUMBER_SELECT && (
          <NumberSelection onSelectNumber={handleNumberSelect} />
        )}

        {stage === AppStage.MENU && (
          <MainMenu 
            activeNumber={activeNumber}
            onSelectStage={setStage} 
            onBack={() => setStage(AppStage.NUMBER_SELECT)}
          />
        )}

        {stage === AppStage.PERCEPTION && (
          <StageOne number={activeNumber} onBack={() => setStage(AppStage.MENU)} />
        )}

        {stage === AppStage.TRACING && (
          <StageTwo number={activeNumber} onBack={() => setStage(AppStage.MENU)} />
        )}

        {stage === AppStage.GAMES && (
          <StageThree number={activeNumber} onBack={() => setStage(AppStage.MENU)} />
        )}
      </main>
    </div>
  );
}

export default App;
