
import {
    generateEmbeddings,
    pool
} from "./00_commonAPIKeyFunction.js";

async function findSimilarity() {
    try {
        // Step 1: Generate embedding for search text
        const colorsData = await generateEmbeddings('get a green color');

        const embedding = colorsData[0].values;

        console.log("Green embedding generated successfully!");

        // Step 2: Convert embedding into pgvector format
        const vectorString = `[${embedding.join(",")}]`;

        // Step 3: Find the most similar color from Neon database
        const result = await pool.query(
            `
            SELECT
                id,
                document,
                embedding <=> $1::vector AS distance
            FROM colors
            ORDER BY embedding <=> $1::vector
            LIMIT 1;
            `,
            [vectorString]
        );

        // Step 4: Display search result
        console.log("Similarity Search Result:");
        console.log(result.rows);

    } catch (error) {
        console.error("Similarity Search Error:", error);
    } finally {
        await pool.end();
    }
}

findSimilarity();
