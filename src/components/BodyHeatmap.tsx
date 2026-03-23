import React from 'react';

interface BodyHeatmapProps {
  patientData: any;
}

export const BodyHeatmap: React.FC<BodyHeatmapProps> = ({ patientData }) => {
  // Mock logic to determine focus points based on patient data
  const hasHighRisk = patientData.tumorSize > 30 || patientData.nodesPositive > 5;
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-[400px] flex flex-col">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Probabilidade de Focos (AI)</h3>
      <div className="flex-1 flex justify-center items-center relative">
        {/* Professional Body Silhouette */}
        <div className="w-32 h-64 bg-slate-100 rounded-full relative overflow-hidden border border-slate-200">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-200 to-slate-100" />
          
          {/* Dynamic Focus Points */}
          <div className={`absolute top-10 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full ${hasHighRisk ? 'bg-red-500' : 'bg-orange-400'} blur-md opacity-70 animate-pulse`} />
          <div className="absolute top-32 left-8 w-8 h-8 rounded-full bg-orange-200 blur-sm animate-pulse delay-700" />
          <div className="absolute bottom-20 right-4 w-6 h-6 rounded-full bg-blue-400 opacity-50 animate-pulse delay-1000" />
        </div>
        
        {/* Legend */}
        <div className="absolute right-0 space-y-2 bg-white/80 p-2 rounded-lg backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs font-medium"><span className="w-3 h-3 bg-red-500 rounded-full"></span> Crítico</div>
          <div className="flex items-center gap-2 text-xs font-medium"><span className="w-3 h-3 bg-orange-400 rounded-full"></span> Alta Prob.</div>
          <div className="flex items-center gap-2 text-xs font-medium"><span className="w-3 h-3 bg-blue-400 rounded-full"></span> Baixa</div>
        </div>
      </div>
    </div>
  );
};
