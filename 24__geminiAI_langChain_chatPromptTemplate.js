
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import dotenv from "dotenv";

dotenv.config();

const model = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
});

async function chat() {
    try {
        // Step 1: Create Prompt Template
        const prompts = ChatPromptTemplate.fromMessages([
            ["system", "Explain topics within 100 words."],
            ["human", "Tell me about {topic} with examples."],
        ]);

        // Step 2: Replace dynamic variable
        const formattedMsg = await prompts.formatMessages({
            topic: "JavaScript",
        });

        // Step 3: Send prompt to Gemini
        const response = await model.invoke(formattedMsg);

        // Step 4: Print AI response
        console.log(response.content);

    } catch (error) {
        console.error("Error:", error);
    }
}

chat();
