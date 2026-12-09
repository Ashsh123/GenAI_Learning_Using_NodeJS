import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { readFileSync, writeFileSync } from "fs";
dotenv.config();

const geminiAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateEmbedding(dataInArray) {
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
  const data = readFileSync("personData.json");
  const dataInArray = JSON.parse(data.toString());
  let responseData = await generateEmbedding(dataInArray);
  responseData = responseData.map((item, index) => {
    return {
      input: dataInArray[index],
      embedContent: item.values,
    };
  });

  createFileForEmbedding(responseData, "personEmbeddingData.json");
}

// uncomment this function calling before running this file
await readFile();

let embeddingData = readFileSync("personEmbeddingData.json");
embeddingData = JSON.parse(embeddingData);

// let suggestion = await generateEmbedding("who is sumit");
let suggestion = await generateEmbedding("where is sumit live in");
suggestion = suggestion[0].values;

let similarity = embeddingData.map((embeddingItem) => {
  const embeddingContent = embeddingItem.embedContent;
  return embeddingContent
    .map((item, index) => {
      return embeddingContent[index] * suggestion[index];
    })
    .reduce((a, b) => a + b, 0);
});

similarity = similarity.map((item, index) => {
  return {
    value: similarity[index],
    input: embeddingData[index].input,
  };
});

similarity.sort((a, b) => b.value - a.value);
console.log(similarity[0]);


// postgresql://neondb_owner:npg_GD03cXUtElaK@ep-raspy-heart-awnnfaf0-pooler.c-12.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require