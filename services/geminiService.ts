import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';

// Fix: Gemini API Key must be obtained exclusively from process.env.API_KEY.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error('Gemini API Key is missing. Please ensure process.env.API_KEY is set.');
  // In a production environment, you might want to handle this more gracefully,
  // e.g., display an error message to the user or disable AI features.
}

const getAIClient = () => {
  if (!API_KEY) {
    throw new Error('Gemini API Key is not configured. Cannot create AI client.');
  }
  // Fix: Use the API_KEY from process.env.API_KEY directly.
  return new GoogleGenAI({ apiKey: API_KEY });
};

export const generateNotes = async (text: string): Promise<string> => {
  try {
    const ai = getAIClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [{ text: `Generate concise and organized study notes from the following text:\n\n${text}` }],
      },
      config: {
        maxOutputTokens: 1024,
      },
    });
    return response.text?.trim() || 'No notes could be generated.';
  } catch (error) {
    console.error('Error generating notes:', error);
    throw new Error('Failed to generate notes. Please try again.');
  }
};

export const streamDoubtSolution = async (
  chatHistory: ChatMessage[],
  onChunk: (chunk: string) => void,
  onComplete: () => void,
  onError: (error: string) => void
) => {
  try {
    const ai = getAIClient();

    // Transform full chat history for Gemini API.
    // The last message in chatHistory is the current user's prompt.
    // All messages before the last one form the historical context.
    const historyParts = chatHistory.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const historicalMessages = historyParts.slice(0, historyParts.length - 1);
    const currentMessageText = historyParts[historyParts.length - 1].parts[0].text;

    // Fix: Pass chat history directly when creating the chat instance.
    // The `Chat` object does not have a `setHistory` method.
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: historicalMessages,
      config: {
        systemInstruction: 'You are Edu Buddy, a helpful AI assistant specializing in solving academic doubts. Provide clear, concise, and easy-to-understand explanations. Keep responses student-friendly.',
      },
    });

    const stream = await chat.sendMessageStream({ message: currentMessageText });

    for await (const chunk of stream) {
      onChunk(chunk.text || '');
    }
    onComplete();
  } catch (error: any) {
    console.error('Error streaming doubt solution:', error);
    onError('Failed to get solution. Please try again. ' + (error.message || ''));
  }
};


export const getAITutorExplanation = async (topic: string): Promise<string> => {
  try {
    const ai = getAIClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [{ text: `Explain the topic "${topic}" in detail, using clear and concise bullet points suitable for a student. Include key concepts and examples.` }],
      },
      config: {
        maxOutputTokens: 1024,
      },
    });
    return response.text?.trim() || 'Could not explain the topic.';
  } catch (error) {
    console.error('Error getting AI Tutor explanation:', error);
    throw new Error('Failed to get explanation. Please try again.');
  }
};

export const generateQuiz = async (topic: string): Promise<string> => {
  try {
    const ai = getAIClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [{ text: `Generate 5 multiple-choice quiz questions about "${topic}". For each question, provide 4 options and clearly indicate the correct answer. Format the output as JSON array of objects with "question", "options" (array of strings), and "correctAnswer" (string of the correct option text).` }],
      },
      config: {
        maxOutputTokens: 1024,
        responseMimeType: "application/json",
      },
    });
    const jsonStr = response.text?.trim();
    if (jsonStr) {
      // Try to parse JSON, handle potential markdown wrappers
      const cleanedJsonStr = jsonStr.startsWith('\`\`\`json') && jsonStr.endsWith('\`\`\`')
        ? jsonStr.substring(7, jsonStr.length - 3).trim()
        : jsonStr;
      return cleanedJsonStr;
    }
    return '[]';
  } catch (error) {
    console.error('Error generating quiz:', error);
    throw new Error('Failed to generate quiz. Please try again. Ensure the API key is valid.');
  }
};