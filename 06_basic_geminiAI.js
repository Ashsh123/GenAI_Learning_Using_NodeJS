import {GoogleGenAI} from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

const googleGenAi = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
})

async function main(){
    const response = await googleGenAi.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:"tell me about your self"
    })
    console.log(response.text);
}
main()