import React from 'react';
import { ChevronRight } from 'lucide-react';

export const TreatmentComparison: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="p-4 border border-slate-200 rounded-xl hover:border-blue-300 cursor-pointer transition-colors bg-white">
      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Protocolo A (Padrão)</span>
      <p className="font-semibold text-slate-700 mt-1">Quimioterapia Neoadjuvante</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-slate-500">Taxa de Sucesso: 68%</span>
        <ChevronRight size={16} className="text-slate-400" />
      </div>
    </div>
    <div className="p-4 border border-slate-200 rounded-xl hover:border-blue-300 cursor-pointer transition-colors bg-white">
      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Protocolo B (Personalizado)</span>
      <p className="font-semibold text-slate-700 mt-1">Inibidores de PARP + Radioterapia</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-slate-500">Taxa de Sucesso: 84%</span>
        <ChevronRight size={16} className="text-slate-400" />
      </div>
    </div>
    <div className="p-4 border-2 border-purple-500 rounded-xl bg-purple-50 relative">
      <div className="absolute -top-2 -right-2 bg-purple-600 text-white text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">Experimental</div>
      <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">Protocolo C (Experimental)</span>
      <p className="font-semibold text-slate-700 mt-1">Imunoterapia + Terapia Alvo</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-slate-500">Taxa de Sucesso: 91% (IA)</span>
        <ChevronRight size={16} className="text-purple-600" />
      </div>
    </div>
  </div>
);
