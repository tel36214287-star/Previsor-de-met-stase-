import React from 'react';

interface HeaderProps {
  onLoadSimulation: (idx: number) => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoadSimulation }) => (
  <div className="flex justify-between items-center mb-8">
    <h1 className="text-2xl font-bold text-slate-900">OncoPredict AI</h1>
    <div className="flex gap-2">
      {[0, 1, 2].map(idx => (
        <button
          key={idx}
          onClick={() => onLoadSimulation(idx)}
          className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
        >
          SIM 0{idx + 1}
        </button>
      ))}
    </div>
  </div>
);
