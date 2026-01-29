
import React from 'react';

interface AudioVisualizerProps {
  active: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ active }) => {
  return (
    <div className={`flex items-center gap-1 h-6 ${active ? 'opacity-100' : 'opacity-30'}`}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1 bg-indigo-500 rounded-full transition-all duration-300 ${
            active ? 'animate-bounce' : 'h-1'
          }`}
          style={{ 
            animationDelay: `${i * 0.1}s`,
            height: active ? '100%' : '4px'
          }}
        ></div>
      ))}
    </div>
  );
};

export default AudioVisualizer;
