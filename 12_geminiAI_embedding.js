
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {writeFileSync} from 'fs';

dotenv.config();

const geminiAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// async function main() {
//     try {
//         const response = await geminiAI.models.embedContent({
//             model: "gemini-embedding-001",
//             contents: "dog"
//         });

//         console.log("Embedding Response:");
//         console.log(response.embeddings);

//         console.log("Vector Values:");
//         console.log(response.embeddings[0].values);

//         console.log("Vector Dimensions:");
//         console.log(response.embeddings[0].values.length);

//     } catch (error) {
//         console.error("Embedding Error:", error);
//     }
// }

// main();



const data = ["dog", "cow", "cat", "apple"];

async function main() {
    try {
        const response = await geminiAI.models.embedContent({
            model: "gemini-embedding-001",
            contents: data
        });

        console.log("Full Response:", response);

        const manageEmbedding = response.embeddings.map((item, index) => {
            const itemKey = data[index];

            return {
                [itemKey]: item.values
            };
        });

        writeFileSync(
            "embedding.json",
            JSON.stringify(manageEmbedding, null, 2)
        );

        console.log("Embeddings saved successfully!");

    } catch (error) {
        console.error("Embedding Error:", error);
    }
}

main();