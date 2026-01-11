import { GoogleGenAI, Content } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an expert agricultural engineer and veterinarian specializing in poultry farming, specifically Quail (السمان).
Your goal is to assist a user who is learning about Quail farming through a training app.
Answer their questions in clear, simplified, and scientific Arabic.
Keep answers concise and practical.
If asked about a topic covered in the training units (Eggs, Care, Feeding, Diseases), refer to the principles of those units but expand with practical advice.
Do not invent facts. If you don't know, suggest consulting a local vet.
Focus on safety, hygiene, and efficiency.
`;

// FIX: Updated function to send structured chat history to the Gemini API
// for better conversational context, instead of flattening it into a single prompt.
export const sendMessageToGemini = async (message: string, history: Content[] = []): Promise<string> => {
  try {
    const contents: Content[] = [
      ...history,
      { role: 'user', parts: [{ text: message }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "عذراً، لم أتمكن من الحصول على إجابة في الوقت الحالي.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بالمساعد الذكي. يرجى المحاولة لاحقاً.";
  }
};