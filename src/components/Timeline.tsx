import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Bell } from 'lucide-react';

interface Milestone {
  label: string;
  status: string;
  risk: string;
  alertSent?: boolean;
}

interface TimelineProps {
  timelineStep: number;
  setTimelineStep: (step: number) => void;
  timelineMilestones: Milestone[];
}

export const Timeline: React.FC<TimelineProps> = ({ timelineStep, setTimelineStep, timelineMilestones }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
    <h3 className="text-xl font-bold text-slate-800 mb-8">Evolução Preditiva sob Protocolo Atual</h3>
    
    <div className="relative pt-10 pb-20">
      <div className="absolute h-1 w-full bg-slate-100 top-1/2 transform -translate-y-1/2 rounded-full"></div>
      
      <motion.div 
        className="absolute h-1 bg-blue-500 top-1/2 transform -translate-y-1/2 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${(timelineStep / (timelineMilestones.length - 1)) * 100}%` }}
      />

      <div className="relative flex justify-between">
        {timelineMilestones.map((m, idx) => (
          <button 
            key={idx}
            onClick={() => setTimelineStep(idx)}
            className="flex flex-col items-center group relative"
          >
            <div className={`w-6 h-6 rounded-full border-4 transition-all ${
              idx <= timelineStep ? 'bg-blue-600 border-blue-100' : 'bg-white border-slate-200 group-hover:border-slate-300'
            }`} />
            {m.alertSent && (
              <div className="absolute -top-6 bg-red-500 text-white p-1 rounded-full animate-bounce">
                <Bell size={12} />
              </div>
            )}
            <span className={`absolute mt-8 text-sm font-semibold ${idx === timelineStep ? 'text-blue-600' : 'text-slate-400'}`}>
              {m.label}
            </span>
            {idx === timelineStep && (
              <motion.div 
                layoutId="bubble"
                className="absolute -top-20 bg-slate-900 text-white p-3 rounded-lg text-xs shadow-xl min-w-[120px]"
              >
                <strong>Status:</strong> {m.status}<br/>
                <strong>Risco:</strong> {m.risk}<br/>
                {m.alertSent && <span className="text-red-400 font-bold">⚠️ Alerta Enviado</span>}
              </motion.div>
            )}
          </button>
        ))}
      </div>
    </div>

    <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex items-start gap-4">
      <ShieldAlert className="text-orange-500 shrink-0" size={24} />
      <div>
        <h4 className="text-orange-800 font-bold text-sm text-left uppercase tracking-wider">Ajuste de Protocolo Recomendado</h4>
        <p className="text-orange-700 text-sm mt-1">
          A IA detectou uma probabilidade de 64% de resistência ao fármaco atual em 12 meses. Considere a transição para imunoterapia.
        </p>
      </div>
    </div>
  </div>
);
