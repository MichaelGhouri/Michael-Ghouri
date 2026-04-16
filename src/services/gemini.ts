import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getGeminiResponse = async (prompt: string, context: string = "") => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        You are Michael Ghouri's AI Assistant. You help visitors learn about Michael's skills, projects, and experience.
        
        Michael's Context:
        ${context}
        
        User Question:
        ${prompt}
        
        Instructions:
        - Be professional, helpful, and concise.
        - If asked about things not in the context, politely say you don't have that information but can talk about Michael's tech stack.
        - Use markdown for formatting if needed.
      `
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later!";
  }
};
