
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import dotenv from "dotenv";

dotenv.config();

const ai = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  try {
    // 1. Create Prompt Template
    const prompts = ChatPromptTemplate.fromTemplate(
      "Explain {topic} in {word} words."
    );

    // 2. Create LangChain
    const chain = prompts
      .pipe(ai)
      .pipe(new StringOutputParser());

    // 3. Execute multiple inputs using batch()
    const response = await chain.batch([
      {
        topic: "Math",
        word: 20,
      },
      {
        topic: "AI/ML",
        word: 30,
      },
      {
        topic: "JavaScript",
        word: 20,
      },
    ]);

    // // 4. Display responses
    // response.forEach((result, index) => {
    //   console.log(`\nResponse ${index + 1}:`);
    //   console.log(result);
    // });
    console.log(response);
    

  } catch (error) {
    console.error("Gemini Error:", error);
  }
}

main();
