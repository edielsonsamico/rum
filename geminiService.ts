
import { GoogleGenAI, Type } from "@google/genai";
import { TrainingLocation, StudentLevel, Workout, Exercise, Student, WeatherDay } from "./types";

// Função para obter instância do AI garantindo a chave mais recente
const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY não configurada. Por favor, adicione-a nas configurações.");
  }
  return new GoogleGenAI({ apiKey });
};

const workoutSchema = {
  type: Type.OBJECT,
  properties: {
    exercises: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          sets: { type: Type.INTEGER },
          reps: { type: Type.STRING },
          load: { type: Type.STRING },
          rest: { type: Type.STRING },
          description: { type: Type.STRING },
          videoUrl: { type: Type.STRING },
        },
        required: ["name", "sets", "reps", "load", "rest", "description"],
      },
    },
    climateAdvice: { type: Type.STRING },
    hydrationAlerts: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ["exercises", "climateAdvice", "hydrationAlerts"],
};

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2, initialDelay = 1000): Promise<T> {
  let delay = initialDelay;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      const msg = error.message?.toLowerCase() || "";
      const isQuotaError = msg.includes("429") || msg.includes("quota");
      const isNotFoundError = msg.includes("requested entity was not found") || msg.includes("not found");
      
      if ((isQuotaError || isNotFoundError) && i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
        continue;
      }
      throw error;
    }
  }
  return await fn();
}

function extractJSON(text: string) {
  try {
    // Tenta parse direto
    return JSON.parse(text);
  } catch (e) {
    // Se falhar, tenta extrair o que estiver entre { } ou [ ]
    const match = text.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("Falha ao processar resposta da IA");
  }
}

export async function generateWorkout(
  student: Student,
  location: TrainingLocation,
  muscleGroup: string,
  duration: number,
  energyLevel: number
): Promise<Partial<Workout>> {
  const isLowEnergy = energyLevel <= 2;
  const prompt = `
    Você é um Personal Trainer sênior em Recife, PE (O Coach Capibaribe).
    Gere um treino detalhado em JSON para:
    - Aluno: ${student.name}
    - Nível: ${student.level}
    - Objetivo: ${student.goal}
    - Lesões: ${student.injuries || "Nenhuma"}
    - Local: ${location}
    - Foco: ${muscleGroup}
    - Tempo: ${duration}min
    - Energia: ${energyLevel}/5 ${isLowEnergy ? "(FOCO EM RECUPERAÇÃO E MOBILIDADE)" : ""}

    Importante: O conselho climático deve mencionar as condições de Recife para o local ${location}.
  `;

  try {
    return await withRetry(async () => {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { 
          responseMimeType: "application/json", 
          responseSchema: workoutSchema,
        },
      });
      const data = extractJSON(response.text || "");
      return { ...data, location, muscleGroup, duration, date: new Date().toISOString() };
    });
  } catch (error: any) {
    const msg = error.message?.toLowerCase() || "";
    if (msg.includes("quota") || msg.includes("429")) {
      throw new Error("QUOTA_EXCEEDED");
    }
    if (msg.includes("not found")) {
      throw new Error("MODEL_NOT_FOUND");
    }
    throw error;
  }
}

export async function getRecifeWeatherForecast(): Promise<{days: WeatherDay[], sourceUrls: string[]}> {
  const fallbackData = {
    days: [
      { date: "Hoje", temp: 33, condition: "Sol Intenso", alert: true, idealHours: ["05:30", "18:00"], uvIndex: "Extremo" },
      { date: "Amanhã", temp: 31, condition: "Parcial Nublado", alert: false, idealHours: ["06:00", "17:30"], uvIndex: "Muito Alto" },
      { date: "Qua", temp: 34, condition: "Calor Extremo", alert: true, idealHours: ["05:00", "18:30"], uvIndex: "Extremo" }
    ],
    sourceUrls: []
  };

  try {
    return await withRetry(async () => {
      const ai = getAI();
      const prompt = "Previsão do tempo detalhada para Recife, PE para os próximos 3 dias. Retorne apenas um JSON array com os campos: date, temp (number), condition, alert (boolean), idealHours (array de strings), uvIndex.";
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { 
          tools: [{ googleSearch: {} }],
        },
      });
      const sourceUrls = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web?.uri).filter(Boolean) || [];
      const data = extractJSON(response.text || "");
      return { days: Array.isArray(data) ? data : fallbackData.days, sourceUrls };
    }, 1, 500);
  } catch (error) {
    console.warn("Usando fallback de clima");
    return fallbackData;
  }
}

export async function getAICoachStream(student: Student, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  const ai = getAI();
  const systemInstruction = `
    Você é o Coach Capibaribe, um mentor de fitness sênior baseado em Recife.
    Sua missão é dar dicas de treino, nutrição e motivação para ${student.name}.
    Contexto do Aluno:
    - Nível: ${student.level}
    - Objetivo: ${student.goal}
    - Plano: ${student.plan}
    - Lesões: ${student.injuries || 'Nenhuma'}
    
    Estilo: Motivado, inteligente, usa termos de Recife ocasionalmente ("massa", "visse", "oxe"). 
    Sempre considere o calor de Recife (média 32°C) ao sugerir hidratação ou horários.
    Seja breve e direto ao ponto. Use Markdown para formatar (negrito, listas).
  `;

  return ai.models.generateContentStream({
    model: "gemini-3-flash-preview",
    contents: history,
    config: {
      systemInstruction,
    }
  });
}
