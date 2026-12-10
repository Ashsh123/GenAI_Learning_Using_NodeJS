import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new ChatGoogleGenerativeAI({
    model:'gemini-3.5-flash-lite',
    apiKey: process.env.GEMINI_API_KEY
})

async function chat(){
    try{
        const response = await ai.invoke(
            "Explain Generative AI in simple words"
        )
        console.log(response.content);
        
    }catch(err){
        console.error("Gemini Error: ",err);
        
    }
}

chat();


