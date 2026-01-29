
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { translations, Language } from "../translations";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const solveMathProblem = async (prompt: string, lang: Language, imageBase64?: string): Promise<string> => {
  const model = 'gemini-3-pro-preview';
  const t = translations[lang].solver;

  try {
    const parts: any[] = [{ text: prompt }];
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: imageBase64.split(',')[1] || imageBase64
        }
      });
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: { parts },
      config: {
        systemInstruction: `${t.aiInstruction} 
        Always provide step-by-step explanations that are easy to understand.
        For SD/SMP, use simple analogies. For S1-S3, use formal mathematical notation and proofs.
        Use clean Markdown for mathematical formulas.`
      }
    });

    return response.text || "I am unable to process your request at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return t.error;
  }
};

export const generateQuizQuestions = async (topic: string, lang: Language, level?: string): Promise<any[]> => {
  const model = 'gemini-3-flash-preview';
  const academicLevel = level || "General";

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: `Create 5 multiple choice questions about: ${topic}. 
      Target Academic Level: ${academicLevel}. 
      (If level is SD, focus on basics. If S1-S3, focus on advanced theory, theorems, and proofs).
      Language: ${lang === 'id' ? 'Indonesian' : 'English'}.
      Provide in pure JSON format. Each object must have: 'question', 'options' (array of 4 strings), and 'correctIndex' (number 0-3).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctIndex: { type: Type.NUMBER }
            },
            required: ["question", "options", "correctIndex"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    return [];
  }
};
