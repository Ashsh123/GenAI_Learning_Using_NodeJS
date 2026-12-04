import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is missing. Check your .env file in the project root.');
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const Gemini_Model = 'gemini-3.5-flash-lite';
const prompt = 'what is coding';

const response = await ai.models.generateContent({
  model: Gemini_Model,
  contents: [
    {
      role: 'user',
      parts: [{ text: prompt }],
    },
  ],
  config: {
    systemInstruction: 'give a basic example of js',
  },
});

console.log(response.text);
console.log('Usage Metadata:', response.usageMetadata);