
import { GoogleGenAI, Type } from "@google/genai";
import { Prescription, IdentificationResult } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLithotherapyAdvice = async (problem: string): Promise<Prescription> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `As an expert lithotherapist with knowledge of Vedic astrology and gemstone healing, provide a healing prescription for: "${problem}". 
    IMPORTANT: Include the Indian names (Hindi and Telugu) for the stone, and suggest a specific weight needed for therapeutic effect (e.g., in carats or ratti).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          stoneName: { type: Type.STRING },
          hindiName: { type: Type.STRING, description: "The name of the gemstone in Hindi script and transliteration" },
          teluguName: { type: Type.STRING, description: "The name of the gemstone in Telugu script and transliteration" },
          color: { type: Type.STRING },
          weight: { type: Type.STRING, description: "Suggested weight in carats or ratti for effectiveness" },
          wearingInstructions: { type: Type.STRING },
          healingProperties: { type: Type.STRING },
          cleansingMethod: { type: Type.STRING },
          advice: { type: Type.STRING }
        },
        required: ["stoneName", "hindiName", "teluguName", "color", "weight", "wearingInstructions", "healingProperties", "cleansingMethod", "advice"]
      },
      systemInstruction: "You are a warm, professional Lithotherapist with deep expertise in global mineralogy and Indian Gemology (Vedic). Focus on vibrational healing and precision."
    }
  });

  return JSON.parse(response.text.trim()) as Prescription;
};

export const identifyCrystal = async (base64Image: string): Promise<IdentificationResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Image
        }
      },
      {
        text: "Identify this crystal/gemstone and provide its lithotherapy properties. IMPORTANT: Include the Hindi and Telugu names of this stone. If it's not a crystal, state that clearly in the name."
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          hindiName: { type: Type.STRING, description: "Name in Hindi" },
          teluguName: { type: Type.STRING, description: "Name in Telugu" },
          confidence: { type: Type.STRING, description: "Confidence level like 'High' or 'Moderate'" },
          primaryProperty: { type: Type.STRING },
          chakra: { type: Type.STRING },
          history: { type: Type.STRING, description: "A brief mythological or historical fact about the stone" }
        },
        required: ["name", "hindiName", "teluguName", "confidence", "primaryProperty", "chakra", "history"]
      }
    }
  });

  return JSON.parse(response.text.trim()) as IdentificationResult;
};
