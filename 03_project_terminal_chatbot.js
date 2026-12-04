import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is missing. Check your .env file in the project root.');
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const Gemini_Model = 'gemini-3.5-flash-lite';
const systemInstruction = 'keep answers short and simple';
const context = [];


// Generate a response from the model
async function aiChat(question) {
    context.push({
        role: 'user',
        parts: [{ text: question }],
    });

    // Generate a response from the model
    const response = await ai.models.generateContent({
        model: Gemini_Model,
        contents: context,
        config: {
            systemInstruction,
        },
    });


    // Update the context with the model's response
    const replyText = response.text ?? '';
    context.push({
        role: 'model',
        parts: [{ text: replyText }],
    });

    console.log('\nOutput Text:', replyText);
}

// Start the terminal chatbot
process.stdout.write('Ask your question: ');


// Handle user input from the terminal
process.stdin.on('data', async (data) => {
    const question = data.toString().trim();
    if (!question) {
        process.stdout.write('Ask your question: ');
        return;
    }

    if (question.toLowerCase() === 'exit') {
        console.log('Exiting...');
        process.exit(0);
    }

    try {
        await aiChat(question);
    } catch (err) {
        console.error('\nError:', err.message);
    }

    process.stdout.write('\nAsk your question: ');
});