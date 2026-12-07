import {GoogleGenAI} from '@google/genai';
import dotenv from 'dotenv'
dotenv.config();

const geminiAI = new GoogleGenAI({
    apiKey : process.env.GEMINI_API_KEY
})  

async function main(){
const response = await geminiAI.models.generateContent({
    model:'gemini-3.1-flash-lite',
    contents:{
        // role:'teacher',
        text:'explain javascript',
    },
    config:{
        systemInstruction:'gave the output in 100 words with a suitable example',
        temperature:2
    }
})
console.log(response.text);
}

main();