import React from 'react';
import { FileText, AlertTriangle } from 'lucide-react';

interface AlertProtocolProps {
  milestone: {
    label: string;
    status: string;
  };
}

export const AlertProtocol: React.FC<AlertProtocolProps> = ({ milestone }) => (
  <div className="bg-red-50 p-6 rounded-2xl border border-red-200 shadow-sm mt-6">
    <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
      <AlertTriangle size={20} className="text-red-600" /> Protocolo de Alerta: {milestone.label}
    </h3>
    <div className="space-y-3 text-sm text-red-900">
      <p><strong>Status Detectado:</strong> {milestone.status}</p>
      <p><strong>Ação Imediata:</strong> Revisão clínica detalhada e reavaliação dos biomarcadores.</p>
      <p><strong>Protocolo Sugerido:</strong> Ajuste de dosagem ou transição para linha de tratamento secundária.</p>
      <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2">
        <FileText size={16} /> Visualizar Relatório Completo
      </button>
    </div>
  </div>
);
