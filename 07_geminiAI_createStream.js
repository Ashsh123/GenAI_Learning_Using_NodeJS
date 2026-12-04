import {GoogleGenAI} from '@google/genai';
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

const googleAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})


app.get('/', async (req, res) => {
       const response = await googleAI.models.generateContentStream({
        model: "gemini-3.5-flash-lite",
        contents: "tell me about yourself in detsil"
    })

    for await (const chunk of response){
        const text = chunk.text;
        if (text) {
            res.write(text);
        }
    }
    res.end('hello');
})

// async function main(){
//     const response = await googleAI.models.generateContentStream({
//         model: "gemini-3.5-flash-lite",
//         contents: "tell me about yourself"
//     })

//     for await (const chunk of response){
//         const text = chunk.text;
//         console.log(text);
//     }
// }
// main()



app.listen(3000, () => {
    console.log('Server is running on port 3000');
})