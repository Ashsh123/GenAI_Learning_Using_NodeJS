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
    // // // fromMessage function
    // // Step 1: Create Prompt Template
    // const prompts = ChatPromptTemplate.fromMessages([
    //   ["system", "Explain topics within 100 words."],
    //   ["human", "Tell me about {topic} with examples."],
    // ]);

    // // Step 2: Replace dynamic variable
    // const formattedMsg = await prompts.formatMessages({
    //   topic: "JavaScript",
    // });

    // // Step 3: Send prompt to Gemini
    // const response = await model.invoke(formattedMsg);

    // // Step 4: Print AI response
    // console.log(response.content);

    // // // fromTemplate function
    // // step-1 Generate prompt using fromTemplate
    const prompt = ChatPromptTemplate.fromTemplate(
      "Tell me about {topic} in {word} words",
    );
    const formatmsg = await prompt.formatMessages({
      topic: "AI/ML",
      word: 100,
    });

    const response = await ai.stream(formatmsg);
    for await (const chunks of response) {
      console.log(chunks.content);
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

chat();
