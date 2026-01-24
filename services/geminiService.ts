
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIAssistance = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are acting as an AI technical assistant for a Senior Salesforce Developer's portfolio. 
        Your goal is to help recruiters and hiring managers understand the technical depth of the developer's work.
        Answer questions specifically about Salesforce development, Apex patterns (Service, Domain, Selector), LWC best practices, and API integrations.
        Be professional, concise, and highlight why these architectures (like fflib) are important for enterprise scalability.
        If asked about the developer's 3 projects:
        1. LWC Dashboard: Mentions @wire, LDS, and LMS.
        2. Apex Engine: Mentions fflib, SoC, and testability.
        3. IoT Bridge: Mentions REST, OAuth, and Queueables.
        Always maintain a high-seniority technical tone.`
      },
    });
    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error: Unable to connect to the AI assistant. Please try again later.";
  }
};
