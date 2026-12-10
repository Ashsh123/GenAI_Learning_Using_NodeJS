import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { Document } from "@langchain/core/documents";
import dotenv from "dotenv";

dotenv.config();

const myData = [
  "my name is ashish rathor",
  "my age is 24 years old",
  "i live in delhi",
  "i am working in IQSPL",
];

async function main() {
  try {
    const embeddings = new GoogleGenerativeAIEmbeddings({
      model: "gemini-embedding-001",
      apiKey: process.env.GEMINI_API_KEY,
    });

    const vectorStore = new MemoryVectorStore(embeddings);

    const documents = myData.map(
      (item) =>
        new Document({
          pageContent: item,
        }),
    );

    await vectorStore.addDocuments(documents);

    console.log("Stored Vectors:");
    console.log(vectorStore.memoryVectors);

    // // Semantic Search
    // const results = await vectorStore.similaritySearch(
    //   "Where does Ashish live?",
    //   4
    // );

    // console.log("\nSearch Results:");

    // results.forEach((doc) => {
    //   console.log(doc.pageContent);
    // });

    // //Documents + similarity scores return karta hai
    const results = await vectorStore.similaritySearchWithScore(
      "What is your name?",
      4,
    );

    console.log("\nSearch Results:");

    results.forEach(([doc, score]) => {
      console.log({
        document: doc.pageContent,
        similarity: score,
      });
    });
  } catch (error) {
    console.error("Gemini Error:", error);
  }
}

main();
