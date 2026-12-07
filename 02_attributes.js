import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is missing. Check your .env file in the project root.');
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const Gemini_Model = 'gemini-3.5-flash-lite';
const prompt = 'what is coding ?';

const response = await ai.models.generateContent({
  model: Gemini_Model,
  contents: [
    {
      role: 'user',
      parts: [{ text: prompt }],
    },
  ],
  config: {
    temperature: 0,
    maxOutputTokens: 400,
  },
});

console.log('Output Text:', response.text);
console.log('Finish Reason:', response.candidates?.[0]?.finishReason);
console.log('Usage Metadata:', response.usageMetadata);