import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
import {readFileSync} from 'fs';
import { generateEmbedding } from "./13_geminiAI_readEmbedding.js";

dotenv.config();

let embeddingData = readFileSync('embedding.json');
embeddingData = JSON.parse(embeddingData);


let suggestion = await generateEmbedding("flower");
suggestion = suggestion[0].values;

let similarity = embeddingData.map((embeddingItem)=>{
    const embeddingContent = embeddingItem.embedContent;
    return embeddingContent.map((item, index)=>{
        return embeddingContent[index]*suggestion[index];
    }).reduce((a,b)=>a+b, 0);
});

similarity = similarity.map((item, index)=>{
    // console.log(similarity[index], embeddingData[index].input);
    return {
        value:similarity[index], input:embeddingData[index].input
    }
})


similarity.sort((a,b)=> b.value - a.value)
console.log(similarity);
