import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  try {
const response = await ai.stream(
        "explain javascript"
    )
    for await (const chunk of response){
        console.log(chunk.content)
    }
  } catch (e) {
    console.error("Gemini Error: ", e);
  }
}

main();
