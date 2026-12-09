
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
    temperature: 0.7,
});

async function chat() {
    try {
        const stream = await ai.stream("Explain JavaScript");

        for await (const chunk of stream) {
            process.stdout.write(chunk.content);
        }

        console.log("\n");
    } catch (error) {
        console.error("Gemini Error:", error);
    }
}

chat();
