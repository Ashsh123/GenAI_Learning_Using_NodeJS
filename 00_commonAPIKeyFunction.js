import {GoogleGenAI} from '@google/genai';
import pg from "pg";
import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const { Pool } = pg;

export async function generateEmbeddings(dataInArray) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: dataInArray,
  });

  return response.embeddings;
}

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});
