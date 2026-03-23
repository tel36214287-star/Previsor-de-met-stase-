import React from 'react';
import { Activity, ShieldAlert, ShieldCheck } from 'lucide-react';

export const TreatmentGuidelines = ({ patientData }: { patientData: any }) => {
  if (!patientData.tumorSize && !patientData.nodesPositive && !patientData.receptors) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center h-full min-h-[200px]">
        <Activity className="text-slate-300 mb-3" size={32} />
        <p className="text-slate-500 font-medium">Insira os dados do paciente para ver as diretrizes de tratamento.</p>
      </div>
    );
  }

  const tumorSize = parseInt(patientData.tumorSize) || 0;
  const nodesPositive = parseInt(patientData.nodesPositive) || 0;
  
  const isAdvanced = tumorSize >= 50 || nodesPositive >= 4;
  const isEarly = tumorSize <= 20 && nodesPositive === 0;
  
  const stageLabel = isAdvanced ? 'Avançado (Estágio III/IV)' : isEarly ? 'Inicial (Estágio I)' : 'Intermediário (Estágio II)';
  const StageIcon = isAdvanced ? ShieldAlert : isEarly ? ShieldCheck : Activity;
  const stageColor = isAdvanced ? 'text-rose-600 bg-rose-100' : isEarly ? 'text-emerald-600 bg-emerald-100' : 'text-amber-600 bg-amber-100';

  const receptors = (patientData.receptors || '').toLowerCase();
  const isHER2 = receptors.includes('her2+') || receptors.includes('her2 positivo');
  const isHR = receptors.includes('er+') || receptors.includes('pr+');
  const isTNBC = receptors.includes('triplo negativo') || receptors.includes('tnbc') || (!isHER2 && !isHR && receptors.length > 5);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 rounded-xl ${stageColor}`}>
          <StageIcon size={24} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">Diretrizes de Tratamento Padrão</h3>
          <p className="text-sm text-slate-500">Baseado no perfil clínico e estadiamento</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-5 bg-slate-50 rounded-xl border border-slate-100">
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
            Estadiamento Inferido: {stageLabel}
          </h4>
          <ul className="space-y-3 text-sm text-slate-600 ml-4">
            {isEarly && (
              <>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Cirurgia:</strong> Conservadora da mama (lumpectomia) com pesquisa de linfonodo sentinela.</span></li>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Radioterapia:</strong> Geralmente recomendada após cirurgia conservadora para controle local.</span></li>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Quimioterapia:</strong> Pode ser omitida dependendo de assinaturas genéticas (ex: Oncotype DX baixo).</span></li>
              </>
            )}
            {!isEarly && !isAdvanced && (
              <>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Cirurgia:</strong> Mastectomia ou cirurgia conservadora, dependendo da relação tumor/mama.</span></li>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Linfonodos:</strong> Dissecção axilar pode ser necessária se linfonodo sentinela for positivo.</span></li>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Terapia Sistêmica:</strong> Quimioterapia adjuvante frequentemente recomendada para reduzir risco de recidiva.</span></li>
              </>
            )}
            {isAdvanced && (
              <>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Terapia Sistêmica Primária:</strong> Quimioterapia neoadjuvante preferencial para reduzir o tumor antes da cirurgia.</span></li>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Cirurgia:</strong> Mastectomia frequentemente necessária, com dissecção axilar completa.</span></li>
                <li className="flex gap-3"><span className="text-slate-400">•</span> <span><strong className="text-slate-700">Radioterapia:</strong> Pós-mastectomia e irradiação de cadeias linfáticas regionais mandatória.</span></li>
              </>
            )}
          </ul>
        </div>

        {(isHER2 || isHR || isTNBC) && (
          <div className="p-5 bg-blue-50/50 rounded-xl border border-blue-100">
            <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              Terapia Alvo e Hormonal
            </h4>
            <ul className="space-y-3 text-sm text-blue-900 ml-4">
              {isHR && <li className="flex gap-3"><span className="text-blue-400">•</span> <span><strong className="text-blue-950">Hormonioterapia:</strong> Tamoxifeno ou Inibidores de Aromatase por 5 a 10 anos.</span></li>}
              {isHER2 && <li className="flex gap-3"><span className="text-blue-400">•</span> <span><strong className="text-blue-950">Terapia Anti-HER2:</strong> Trastuzumabe (com ou sem Pertuzumabe) por 1 ano, associado à quimioterapia.</span></li>}
              {isTNBC && <li className="flex gap-3"><span className="text-blue-400">•</span> <span><strong className="text-blue-950">Triplo Negativo:</strong> Considerar imunoterapia (ex: Pembrolizumabe) associada à quimioterapia se PD-L1 positivo.</span></li>}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
