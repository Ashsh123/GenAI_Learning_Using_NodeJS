
import { generateEmbeddings, pool } from "./00_commonAPIKeyFunction.js";

async function createEmbeddings() {
    try {
        // Step 1: Prepare multiple documents
        const documents = [
            "Sumit is doing job in LNIPE as a Physical Instructor",
            "Sumit lives in Gwalior",
            "Sumit owns a Tata car",
            "Sumit is Ajay's friend",
            "Sumit's age is 24 years old",
        ];

        // Step 2: Generate embeddings
        const embeddings = await generateEmbeddings(documents);

        console.log("Embeddings generated successfully!");
        console.log("Total embeddings:", embeddings.length);

        // Step 3: Create table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_data (
                id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                document TEXT NOT NULL,
                embedding VECTOR(3072) NOT NULL
            );
        `);

        // Step 4: Insert embeddings
        for (let i = 0; i < documents.length; i++) {

            const embedding = embeddings[i].values;

            const vectorString = `[${embedding.join(",")}]`;

            const result = await pool.query(
                `
                INSERT INTO user_data (document, embedding)
                VALUES ($1, $2::vector)
                RETURNING id, document;
                `,
                [documents[i], vectorString]
            );

            console.log("Inserted successfully:");
            console.log(result.rows[0]);
        }

    } catch (error) {
        console.error("Error inserting embedding:", error);
        throw error;
    }
}

// READ OPERATION
async function readEmbeddings(question = '') {
    try {

        // CASE 1: Normal Read
        if (!question.trim()) {

            const result = await pool.query(`
                SELECT id, document
                FROM user_data
                ORDER BY id ASC;
            `);

            console.log("\n========== All User Data ==========");
            console.table(result.rows);
            console.log("Total records:", result.rowCount);

            return;
        }

        // CASE 2: Semantic Similarity Search

        // Step 1: Generate embedding for question
        const questionEmbedding = await generateEmbeddings(question);

        const embedding = questionEmbedding[0].values;

        // Step 2: Convert embedding into pgvector format
        const vectorString = `[${embedding.join(",")}]`;

        // Step 3: Search similar records
        const result = await pool.query(
            `
            SELECT
                id,
                document,
                embedding <=> $1::vector AS distance
            FROM user_data
            ORDER BY embedding <=> $1::vector
            LIMIT 1;
            `,
            [vectorString]
        );

        // Step 4: Display search results
        console.log(`\n========== Search Results: ${question} ==========`);

        console.table(result.rows);

    } catch (error) {
        console.error("Read Operation Error:", error);
        throw error;
    }
}


// MAIN FUNCTION
async function main() {
    try {
        // First execute CREATE
        // await createEmbeddings();

        // Then execute READ
        // await readEmbeddings();
        await readEmbeddings("is sumit has a car");

    } catch (error) {
        console.error("Database Operation Failed:", error);
    } finally {
        // Close connection only once
        await pool.end();
    }
}

main();
