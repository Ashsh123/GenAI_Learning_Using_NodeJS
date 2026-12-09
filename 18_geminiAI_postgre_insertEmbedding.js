import { generateEmbeddings, pool } from "./00_commonAPIKeyFunction.js";
async function insertEmbeddings() {
  try {
    // Step 1: Generate embedding using Gemini
    const colorsData = await generateEmbeddings("red");

    // Step 2: Extract embedding vector
    const embedding = colorsData[0].values;

    console.log("Embedding generated successfully!");
    console.log("Embedding dimensions:", embedding.length);

    // Step 3: Create colors table if it does not exist
    await pool.query(`
            CREATE TABLE IF NOT EXISTS colors (
                id TEXT PRIMARY KEY,
                 document TEXT NOT NULL,
                embedding VECTOR(3072) NOT NULL
            );
        `);

    // Step 4: Convert embedding array into pgvector format
    const vectorString = `[${embedding.join(",")}]`;

    // Step 5: Insert embedding into Neon PostgreSQL
    // If ID already exists, update the existing record
    const result = await pool.query(
      `
            INSERT INTO colors (id, document, embedding)
            VALUES ($1, $2, $3::vector)
            ON CONFLICT (id)
            DO UPDATE SET
                document = EXCLUDED.document,
                embedding = EXCLUDED.embedding
            RETURNING id, document;
            `,
      ["2", "red", vectorString],
    );

    console.log("Embedding inserted successfully!");
    console.log(result.rows[0]);
  } catch (error) {
    console.error("Error inserting embedding:", error);
  } finally {
    await pool.end();
  }
}

insertEmbeddings();
