import {ChatGoogleGenerativeAI} from '@langchain/google-genai';
import {ChatPromptTemplate} from '@langchain/core/prompts';
import dotenv from 'dotenv';
dotenv.config();

const ai = new ChatGoogleGenerativeAI({
    model:'gemini-3.5-flash-lite',
    apiKey: process.env.GEMINI_API_KEY  
})

async function main() {
    try {
        const prompt = ChatPromptTemplate.fromMessages([
            ["system","Explain {topic} with 100 words",],
            ["human","Tell me about {topic} with example"]
        ])

        const formattedMsg =await prompt.formatMessages({
            topic:"Javascript"
        })

        const response = await ai.invoke(formattedMsg);

        console.log(response);
        
    } catch (error) {
        console.error("Gemini Error", error);
        
    }
}

main();