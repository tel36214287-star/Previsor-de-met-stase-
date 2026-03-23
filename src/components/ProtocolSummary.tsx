import React from 'react';
import { FileText } from 'lucide-react';

interface ProtocolSummaryProps {
  protocolName: string;
  summary: string;
}

export const ProtocolSummary: React.FC<ProtocolSummaryProps> = ({ protocolName, summary }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mt-6">
    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
      <FileText size={20} className="text-purple-600" /> Resumo: {protocolName}
    </h3>
    <p className="text-slate-600 text-sm leading-relaxed">
      {summary}
    </p>
  </div>
);
