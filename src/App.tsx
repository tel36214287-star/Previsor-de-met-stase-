/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { Header } from './components/Header';
import { PatientForm } from './components/PatientForm';
import { RiskRadar } from './components/RiskRadar';
import { BodyHeatmap } from './components/BodyHeatmap';
import { Timeline } from './components/Timeline';
import { TreatmentComparison } from './components/TreatmentComparison';
import { ProtocolSummary } from './components/ProtocolSummary';
import { AlertProtocol } from './components/AlertProtocol';
import { Footer } from './components/Footer';
import { TreatmentGuidelines } from './components/TreatmentGuidelines';
import { analyzeRisk } from './services/geminiService';

const FormattedRecommendation = ({ text }: { text: string }) => {
  const renderBold = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-blue-950">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="text-slate-700 leading-relaxed space-y-3 mt-4">
      {text.split('\n').map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('*') || trimmed.startsWith('-')) {
          return (
            <div key={i} className="flex gap-3 ml-2">
              <span className="text-blue-500">•</span>
              <span className="text-blue-900">{renderBold(trimmed.replace(/^[\*\-]\s*/, ''))}</span>
            </div>
          );
        }
        return <p key={i} className="text-blue-900">{renderBold(trimmed)}</p>;
      })}
    </div>
  );
};

const simulations = [
  {
    name: 'Maria Silva', age: '52', sex: 'F', histology: 'carcinoma_ductal', grade: 'G3', tumorSize: '35', lvi: true, margins: 'comprometidas', nodesEvaluated: '15', nodesPositive: '8', nodesMetastasisSize: '12', extranodalExtension: true, receptors: 'ER+, PR+, HER2+', ki67: '65', geneticSignatures: 'TP53', tumorMarkers: 'CA 15-3: 85', ldh: '350', nlr: '4.5', ecog: '1', comorbidities: 'Hipertensão',
    genetics: 140, lifestyle: 60, history: 110, biomarkers: 130, environment: 90
  },
  {
    name: 'João Santos', age: '65', sex: 'M', histology: 'adenocarcinoma', grade: 'G1', tumorSize: '12', lvi: false, margins: 'negativas', nodesEvaluated: '5', nodesPositive: '0', nodesMetastasisSize: '0', extranodalExtension: false, receptors: 'EGFR', ki67: '15', geneticSignatures: 'N/A', tumorMarkers: 'CEA: 2.1', ldh: '180', nlr: '2.1', ecog: '0', comorbidities: 'Nenhuma',
    genetics: 80, lifestyle: 100, history: 70, biomarkers: 60, environment: 110
  },
  {
    name: 'Ana Oliveira', age: '45', sex: 'F', histology: 'carcinoma_escamosas', grade: 'G2', tumorSize: '20', lvi: false, margins: 'exiguas', nodesEvaluated: '10', nodesPositive: '1', nodesMetastasisSize: '3', extranodalExtension: false, receptors: 'PD-L1: 30%', ki67: '40', geneticSignatures: 'N/A', tumorMarkers: 'CEA: 4.5', ldh: '220', nlr: '3.2', ecog: '0', comorbidities: 'Diabetes tipo 2',
    genetics: 90, lifestyle: 85, history: 95, biomarkers: 90, environment: 100
  }
];

const PrognosisDashboard = () => {
  const [timelineStep, setTimelineStep] = useState(0);
  const [activeTab, setActiveTab] = useState('patologia');
  const [selectedProtocol, setSelectedProtocol] = useState<string | null>('Protocolo C (Experimental)');
  const [protocolSummary, setProtocolSummary] = useState<string>('O Protocolo C combina imunoterapia de última geração com terapia alvo molecular. Este tratamento visa bloquear vias de sinalização específicas que promovem o crescimento do tumor, ao mesmo tempo que estimula o sistema imunológico do paciente a reconhecer e destruir células cancerígenas. Indicado para casos com alta carga mutacional e expressão de biomarcadores específicos, apresenta uma taxa de sucesso preditiva de 91% em modelos de IA, superando as abordagens convencionais.');
  const [patientData, setPatientData] = useState({
    name: '', age: '', sex: '', histology: '', grade: '', tumorSize: '', lvi: false, margins: '', nodesEvaluated: '', nodesPositive: '', nodesMetastasisSize: '', extranodalExtension: false, receptors: '', ki67: '', geneticSignatures: '', tumorMarkers: '', ldh: '', nlr: '', ecog: '', comorbidities: '',
    genetics: 120, lifestyle: 98, history: 86, biomarkers: 99, environment: 85,
  });
  const [geminiRecommendation, setGeminiRecommendation] = useState<string | null>(null);
  const [showSaveToast, setShowSaveToast] = useState(false);

  const radarData = [
    { subject: 'Genética', A: patientData.genetics, fullMark: 150 },
    { subject: 'Estilo de Vida', A: patientData.lifestyle, fullMark: 150 },
    { subject: 'Histórico Clínico', A: patientData.history, fullMark: 150 },
    { subject: 'Biomarcadores', A: patientData.biomarkers, fullMark: 150 },
    { subject: 'Ambiente', A: patientData.environment, fullMark: 150 },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setPatientData(prev => ({ ...prev, [name]: val }));
  };

  const handleSavePatient = () => {
    console.log('Paciente salvo:', patientData);
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 3000);
  };

  const handleCalculate = async () => {
    console.log('Calculando risco...', patientData);
    
    // Simulating a calculation update
    const newPatientData = {
      ...patientData,
      genetics: Math.floor(Math.random() * 150),
      lifestyle: Math.floor(Math.random() * 150),
      history: Math.floor(Math.random() * 150),
      biomarkers: Math.floor(Math.random() * 150),
      environment: Math.floor(Math.random() * 150),
    };
    
    setPatientData(newPatientData);

    const scores = [newPatientData.genetics, newPatientData.lifestyle, newPatientData.history, newPatientData.biomarkers, newPatientData.environment];
    const avgRisk = scores.reduce((a, b) => a + b, 0) / scores.length;

    if (avgRisk > 75) {
      const recommendation = await analyzeRisk(newPatientData, avgRisk);
      setGeminiRecommendation(recommendation);
    } else {
      setGeminiRecommendation(null);
    }
  };

  const timelineMilestones = [
    { label: "Atual", status: "Estável", risk: "Baixo", alertSent: false },
    { label: "6 Meses", status: "Monitoramento", risk: "Moderado", alertSent: false },
    { label: "12 Meses", status: "Intervenção Sugerida", risk: "Alerta", alertSent: true },
    { label: "24 Meses", status: "Remissão Prevista", risk: "Baixo", alertSent: false }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
      <Header onLoadSimulation={(idx) => setPatientData(simulations[idx])} />
      
      <PatientForm 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        handleInputChange={handleInputChange} 
        patientData={patientData}
        onCalculate={handleCalculate}
        onSave={handleSavePatient}
      />

      {showSaveToast && (
        <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-6 z-50">
          <CheckCircle size={24} />
          <span className="font-medium">Paciente salvo com sucesso!</span>
        </div>
      )}

      {geminiRecommendation && (
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200 shadow-sm mb-8">
          <h3 className="text-lg font-bold text-blue-800 mb-2">Recomendação da IA (Gemini)</h3>
          <FormattedRecommendation text={geminiRecommendation} />
        </div>
      )}

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <RiskRadar data={radarData} />
          <BodyHeatmap patientData={patientData} />
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-6">
          <TreatmentGuidelines patientData={patientData} />
          <Timeline timelineStep={timelineStep} setTimelineStep={setTimelineStep} timelineMilestones={timelineMilestones} />
          <TreatmentComparison />
          {selectedProtocol && (
            <ProtocolSummary protocolName={selectedProtocol} summary={protocolSummary} />
          )}
          {timelineMilestones[timelineStep].alertSent && (
            <AlertProtocol milestone={timelineMilestones[timelineStep]} />
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrognosisDashboard;
