import React, { useRef, useEffect, useState } from 'react';
import { playTextToSpeech, generatePraise } from '../services/geminiService';
import { NUMBER_CONFIGS } from '../data/numberData';

interface StageTwoProps {
  number: number;
  onBack: () => void;
}

export const StageTwo: React.FC<StageTwoProps> = ({ number, onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const config = NUMBER_CONFIGS[number];

  // Draw the template on load
  useEffect(() => {
    resetCanvas();
  }, [number]);

  const resetCanvas = () => {
    setCompleted(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Template (Gray)
    const p = new Path2D(config.path);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 40;
    ctx.strokeStyle = '#e5e7eb'; // gray-200
    ctx.stroke(p);

    // Draw Dashed Guide
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#9ca3af'; // gray-400
    ctx.setLineDash([10, 10]);
    ctx.stroke(p);
    ctx.setLineDash([]);
  };

  const getPos = (e: MouseEvent | TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: any) => {
    if (completed) return;
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = async () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas || completed) return;

    // Simple check: Count colored pixels
    // A robust app would use path distance checking, but for this demo, pixel density is sufficient
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    let coloredPixels = 0;
    
    // Check for our drawing color (purple-500 hex approx #a855f7 -> r168 g85 b247)
    // We'll check roughly non-gray/white pixels
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] > 0 && data[i+1] < 200 && data[i+3] > 100) {
        coloredPixels++;
      }
    }

    // Threshold dependent on number complexity, simplified for demo
    if (coloredPixels > 1000) { 
      setCompleted(true);
      const praise = await generatePraise(`wrote the number ${number}`);
      playTextToSpeech(`${praise} You wrote number ${number}!`);
    }
  };

  const draw = (e: any) => {
    if (!isDrawing || completed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e.nativeEvent);

    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#a855f7'; // purple-500
    ctx.shadowBlur = 0;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  // Reset path on start
  const handleMouseDown = (e: any) => {
    const ctx = canvasRef.current?.getContext('2d');
    ctx?.beginPath();
    startDrawing(e);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-purple-600 mb-2">Write "{number}"</h2>
        <p className="text-gray-500">Trace the lines!</p>
      </div>

      <div className="relative bg-white rounded-3xl shadow-xl border-4 border-purple-100 p-4">
        <canvas
          ref={canvasRef}
          width={300}
          height={400}
          className="touch-none cursor-crosshair"
          onMouseDown={handleMouseDown}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={handleMouseDown}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        
        {completed && (
           <div className="absolute inset-0 bg-white/80 rounded-2xl flex flex-col items-center justify-center animate-fade-in">
             <span className="text-8xl mb-4">⭐</span>
             <h3 className="text-3xl font-bold text-purple-600">Great Job!</h3>
             <button 
               onClick={resetCanvas}
               className="mt-6 px-8 py-3 bg-purple-500 text-white rounded-full font-bold shadow-lg hover:bg-purple-600"
             >
               Write Again
             </button>
           </div>
        )}
      </div>

      <button onClick={onBack} className="mt-12 px-6 py-3 rounded-full bg-gray-200 text-gray-700 font-bold hover:bg-gray-300 transition">
        Back
      </button>
    </div>
  );
};
