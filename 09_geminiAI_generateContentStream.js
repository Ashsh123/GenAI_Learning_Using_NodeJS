import express from 'express';
import {GoogleGenAI} from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();


const app = express();

const geminiAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})


// // terminal generate content stream function
// async function streamContent(){

//     const response = await geminiAI.models.generateContentStream({
//         model:'gemini-3.5-flash-lite',
//         contents:'What is Cloud Computing in details ?',
//         config:{
//             systemInstructions:'Give a detailed explaination of the giveng topic in a structured format with examples and use cases. Use headings and subheadings where necessary. Keep the response concise and to the point. Avoid unnecessary information.'
//         }

//     })
//     let count = 1;

//     for await(const chunk of response){
//         const text = chunk.text;
//         console.log("This is chunk "+count+" : "+text);
//         count++;
//     }

// }

// streamContent();


// browser generate content stream function

app.get('/', async (req, res)=>{
     const response = await geminiAI.models.generateContentStream({
        model:'gemini-3.5-flash-lite',
        contents:'What is Cloud Computing in details ?',
        config:{
            systemInstructions:'Give a detailed explaination of the giveng topic in a structured format with examples and use cases. Use headings and subheadings where necessary. Keep the response concise and to the point. Avoid unnecessary information.'
        }
    })
    
    for await(const chunk of response){
        const text = chunk.text;
        res.write(text);
    }
    res.end('______Data is Completed______');
})

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})