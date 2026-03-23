import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const analyzeRisk = async (patientData: any, riskScore: number) => {
  const prompt = `
    Analise os dados do paciente abaixo e o risco de metástase calculado de ${riskScore.toFixed(2)}/150.
    Dados: ${JSON.stringify(patientData)}
    
    O risco está acima do limite de segurança. Forneça uma recomendação clínica específica, estruturada e concisa.
    Use formatação Markdown (negrito para termos importantes, listas com marcadores para ações).
    Garanta ortografia e gramática impecáveis em Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "Você é um assistente médico especialista em oncologia. Forneça recomendações baseadas em evidências.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao analisar risco com Gemini:", error);
    return "Não foi possível gerar recomendação automática no momento. Por favor, tente novamente mais tarde.";
  }
};
