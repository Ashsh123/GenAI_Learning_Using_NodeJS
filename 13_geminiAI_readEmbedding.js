import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { readFileSync, writeFileSync } from "fs";

dotenv.config();

const geminiAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateEmbedding(dataInArray) {
  const response = await geminiAI.models.embedContent({
    model: "gemini-embedding-001",
    contents: dataInArray,
  });

  return response.embeddings;
}

function createFileForEmbedding(data, file) {
  const fileData = JSON.stringify(data);
  const bufferData = Buffer.from(fileData);
  writeFileSync(file, bufferData);
}

async function readFile() {
  const data = readFileSync("readData.json");
  const dataInArray = JSON.parse(data.toString());
  let responseData = await generateEmbedding(dataInArray);
  responseData = responseData.map((item, index)=>{
    return {
        input:dataInArray[index],embedContent:item.values
    }
  })

  createFileForEmbedding(responseData, "embedding.json");

}


// // uncomment this function calling before running this file
// readFile();
