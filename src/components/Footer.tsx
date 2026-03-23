import React from 'react';
import { Info } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
    <div className="flex items-center gap-2 text-slate-500 text-xs italic">
      <Info size={14} />
      ⚠️ Este software é uma ferramenta de auxílio à decisão clínica e não substitui o diagnóstico médico humano.
    </div>
    <div className="flex items-center gap-4 text-slate-400 text-xs">
      <span className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full" /> Dados Criptografados (AES-256)</span>
      <span>Versão AI 2.4.0</span>
    </div>
  </footer>
);
