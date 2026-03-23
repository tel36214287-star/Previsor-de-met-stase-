import React from 'react';

interface PatientFormProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  patientData: any;
  onCalculate: () => void;
  onSave: () => void;
}

const FormInput = ({ label, ...props }: any) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold text-slate-500 uppercase">{label}</label>
    <input {...props} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
  </div>
);

const FormSelect = ({ label, children, ...props }: any) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold text-slate-500 uppercase">{label}</label>
    <select {...props} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all">
      {children}
    </select>
  </div>
);

export const PatientForm: React.FC<PatientFormProps> = ({ activeTab, setActiveTab, handleInputChange, patientData, onCalculate, onSave }) => {
  const tabs = [
    { id: 'patologia', label: 'Patologia' },
    { id: 'molecular', label: 'Molecular' },
    { id: 'biomarcadores', label: 'Biomarcadores' },
    { id: 'paciente', label: 'Paciente' },
  ];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-8">Protocolo de Risco Metastático</h2>
      
      <div className="flex border-b border-slate-200 mb-8 gap-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-4 text-sm font-semibold transition-all ${activeTab === tab.id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activeTab === 'patologia' && (
          <>
            <FormSelect label="Tipo Histológico" name="histology" value={patientData.histology} onChange={handleInputChange}><option value="">Selecione...</option><option value="carcinoma_ductal">Carcinoma Ductal Invasivo</option><option value="adenocarcinoma">Adenocarcinoma</option><option value="carcinoma_escamosas">Carcinoma de Células Escamosas</option></FormSelect>
            <FormSelect label="Grau (G1-G3)" name="grade" value={patientData.grade} onChange={handleInputChange}><option value="">Selecione...</option><option value="G1">G1 - Bem diferenciado</option><option value="G2">G2 - Moderadamente</option><option value="G3">G3 - Pobremente/Indiferenciado</option></FormSelect>
            <FormInput label="Tamanho do Tumor (mm)" name="tumorSize" value={patientData.tumorSize} type="number" onChange={handleInputChange} />
            <div className="flex items-center gap-3 pt-6"><input type="checkbox" name="lvi" checked={patientData.lvi} onChange={handleInputChange} className="w-5 h-5" /> <span className="font-medium text-slate-700">Invasão Linfovascular (LVI)</span></div>
            <FormSelect label="Margens Cirúrgicas" name="margins" value={patientData.margins} onChange={handleInputChange}><option value="">Selecione...</option><option value="negativas">Negativas</option><option value="comprometidas">Comprometidas</option><option value="exiguas">Exíguas</option></FormSelect>
            <FormInput label="Nº Linfonodos Avaliados" name="nodesEvaluated" value={patientData.nodesEvaluated} type="number" onChange={handleInputChange} />
            <FormInput label="Nº Linfonodos Positivos" name="nodesPositive" value={patientData.nodesPositive} type="number" onChange={handleInputChange} />
          </>
        )}
        {activeTab === 'molecular' && (
          <>
            <FormInput label="Status de Receptores (ER/PR/HER2/EGFR...)" name="receptors" value={patientData.receptors} onChange={handleInputChange} />
            <FormInput label="Ki-67 (%)" name="ki67" value={patientData.ki67} type="number" onChange={handleInputChange} />
            <FormInput label="Assinaturas Genéticas (TP53, PIK3CA...)" name="geneticSignatures" value={patientData.geneticSignatures} onChange={handleInputChange} />
          </>
        )}
        {activeTab === 'biomarcadores' && (
          <>
            <FormInput label="Marcadores Tumorais (CEA, CA 15-3...)" name="tumorMarkers" value={patientData.tumorMarkers} onChange={handleInputChange} />
            <FormInput label="LDH (U/L)" name="ldh" value={patientData.ldh} type="number" onChange={handleInputChange} />
            <FormInput label="Relação Neutrófilo-Linfócito (NLR)" name="nlr" value={patientData.nlr} type="number" onChange={handleInputChange} />
          </>
        )}
        {activeTab === 'paciente' && (
          <>
            <FormInput label="Nome do Paciente" name="name" value={patientData.name} onChange={handleInputChange} />
            <FormInput label="Idade" name="age" value={patientData.age} type="number" onChange={handleInputChange} />
            <FormSelect label="Sexo" name="sex" value={patientData.sex} onChange={handleInputChange}><option value="">Selecione...</option><option value="F">Feminino</option><option value="M">Masculino</option></FormSelect>
            <FormSelect label="Performance Status (ECOG)" name="ecog" value={patientData.ecog} onChange={handleInputChange}><option value="">Selecione...</option><option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></FormSelect>
            <div className="col-span-2 flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-500 uppercase">Comorbidades Relevantes</label>
              <textarea name="comorbidities" value={patientData.comorbidities} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all h-24" />
            </div>
          </>
        )}
      </div>
      
      <div className="mt-10 flex justify-end gap-4">
        <button
          onClick={onSave}
          disabled={!patientData.name}
          className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-xl font-bold disabled:border-slate-300 disabled:text-slate-400 disabled:cursor-not-allowed hover:bg-blue-50 transition-all"
        >
          Salvar Paciente
        </button>
        <button
          onClick={onCalculate}
          disabled={!patientData.name || !patientData.histology}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          Calcular Risco Metastático
        </button>
      </div>
    </div>
  );
};
