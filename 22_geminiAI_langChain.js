import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

dotenv.config();

const model = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.7,
});

async function main() {
  try {
    const response = await model.invoke(
      "Explain Generative AI in simple words",
    );

    console.log(response.content);
  } catch (error) {
    console.error("Gemini Error:", error);
  }
}

main();
