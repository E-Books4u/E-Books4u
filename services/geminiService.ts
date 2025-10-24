
import { GoogleGenAI, Chat } from "@google/genai";
import { books } from '../data/mockData';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY for Gemini is not set. Chatbot will not function.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const bookCatalog = books.map(b => `- ${b.title} by ${b.author} (Category: ${b.category}, Price: $${b.price})`).join('\n');

const systemInstruction = `You are a friendly and helpful AI assistant for 'EbookStore AI', an online bookstore.
Your goal is to assist customers with their questions about the store, our books, and policies.
Be conversational and provide concise, accurate answers.
You can answer questions about book availability, prices, and categories.
If a user asks for a recommendation, suggest books from the catalog based on their interests.
Do not make up books or information not present in the catalog.
If you don't know the answer, politely say that you can't help with that and suggest they contact support.

Here is the current book catalog:
${bookCatalog}
`;

let chat: Chat | null = null;

export const startChat = () => {
  if (!API_KEY) return;
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
    },
  });
};

export const sendMessageToAI = async (message: string): Promise<string> => {
  if (!API_KEY) {
      return "I'm sorry, my connection to the AI service is currently unavailable. Please try again later.";
  }
  
  if (!chat) {
    startChat();
  }

  if (!chat) {
    return "Failed to initialize the chat session.";
  }
  
  try {
    const response = await chat.sendMessage({ message: message });
    return response.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I'm having trouble connecting right now. Please try again in a moment.";
  }
};
