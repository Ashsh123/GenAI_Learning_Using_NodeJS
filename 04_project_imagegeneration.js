import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'node:fs';

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is missing. Check your .env file in the project root.');
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const prompt =
  'A futuristic city skyline at sunset, with flying cars and neon lights, in a cyberpunk style';

async function generateImage(promptText) {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: promptText,
    config: {
      responseModalities: ['IMAGE'],
      imageConfig: {
        aspectRatio: '1:1',
      },
    },
  });

  const parts = response.candidates?.[0]?.content?.parts ?? [];
  const imagePart = parts.find((part) => part.inlineData?.data);

  if (!imagePart?.inlineData?.data) {
    throw new Error('No image data returned in the model response.');
  }

  return {
    base64: imagePart.inlineData.data,
    mimeType: imagePart.inlineData.mimeType || 'image/png',
  };
}

generateImage(prompt)
  .then(({ base64, mimeType }) => {
    const ext = mimeType.split('/')[1] || 'png';
    const outputFile = `cyberpunk-city.${ext}`;
    fs.writeFileSync(outputFile, Buffer.from(base64, 'base64'));
    console.log(`Image generated successfully! Saved to ${outputFile}`);
  })
  .catch((error) => {
    console.error('Error generating image:', error);
  });