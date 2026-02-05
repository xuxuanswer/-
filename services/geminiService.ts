import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Message, MessageRole, NSFC_SYSTEM_INSTRUCTION } from "../types";

let ai: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

export const initializeGemini = (apiKey: string) => {
  ai = new GoogleGenAI({ apiKey });
};

export const startChatSession = async (initialContext: string): Promise<string> => {
  if (!ai) throw new Error("Gemini API not initialized");

  // Create a chat session with the specialized persona
  // Using gemini-2.0-flash for complex text tasks (Academic Analysis)
  chatSession = ai.chats.create({
    model: 'gemini-2.0-flash',
    config: {
      systemInstruction: NSFC_SYSTEM_INSTRUCTION,
      temperature: 0.7, 
    }
  });

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({
      message: `[System Injection: Documents Uploaded]

      The user has provided the following text content from their reference papers.
      Please perform Step 1 (Reviewer's Scan) immediately based on these texts.

      --- BEGIN PAPERS ---
      ${initialContext}
      --- END PAPERS ---

      Start your analysis now.`
    });

    return response.text || "Error: No response text generated.";
  } catch (error: unknown) {
    console.error("Gemini Error:", error);
    const err = error as { status?: number; message?: string };
    if (err.status === 403 || (err.message && err.message.includes('403'))) {
      throw new Error("API Key Error (403): Your API key may be invalid, expired, or lacks permission to access this model. Please verify your Gemini API key.");
    }
    if (err.status === 401 || (err.message && err.message.includes('401'))) {
      throw new Error("Authentication Error (401): Invalid API key. Please check your Gemini API key.");
    }
    if (err.status === 429 || (err.message && err.message.includes('429'))) {
      throw new Error("Rate Limit Error (429): Too many requests. Please wait and try again.");
    }
    throw error;
  }
};

export const sendChatMessage = async (userMessage: string): Promise<string> => {
  if (!chatSession) throw new Error("Chat session not started");

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({
      message: userMessage
    });
    return response.text || "";
  } catch (error: unknown) {
    console.error("Gemini Error:", error);
    const err = error as { status?: number; message?: string };
    if (err.status === 403 || (err.message && err.message.includes('403'))) {
      throw new Error("API Key Error (403): Your API key may be invalid, expired, or lacks permission. Please verify your Gemini API key.");
    }
    if (err.status === 401 || (err.message && err.message.includes('401'))) {
      throw new Error("Authentication Error (401): Invalid API key.");
    }
    if (err.status === 429 || (err.message && err.message.includes('429'))) {
      throw new Error("Rate Limit Error (429): Too many requests. Please wait and try again.");
    }
    throw error;
  }
};