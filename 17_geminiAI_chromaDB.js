
// import { ChromaClient } from "chromadb";
// import { generateEmbedding } from "./13_geminiAI_readEmbedding.js";

// const chroma = new ChromaClient({
//   host: "localhost",
//   port: 8000,
//   ssl: false,
// });

// async function main() {
//   try {
//     const documents = [
//       "Sumit is a software developer",
//       "Rahul is a teacher",
//       "Amit is a businessman",
//       "Priya is a web developer",
//     ];

//     const collection = await chroma.getOrCreateCollection({
//       name: "person_collection_test",
//       embeddingFunction: null,
//     });

//     console.log("Collection connected!");

//     const response = await generateEmbedding(documents);
//     const embeddings = response.map((item) => item.values);

//     console.log("Embedding count:", embeddings.length);
//     console.log("Embedding dimensions:", embeddings[0]?.length);

//     await collection.upsert({
//       ids: ["1", "2", "3", "4"],
//       documents,
//       embeddings,
//     });

//     console.log("Data inserted successfully!");

//     const count = await collection.count();
//     console.log("Total records:", count);

//   } catch (error) {
//     console.error("Error name:", error.name);
//     console.error("Error message:", error.message);
//     console.error("Error cause:", error.cause);
//     console.error(error);
//   }
// }

// main();






import { ChromaClient } from "chromadb";

const chroma = new ChromaClient({
  host: "localhost",
  port: 8000,
  ssl: false,
});

async function main() {
  try {
    const collection = await chroma.getOrCreateCollection({
      name: "http_debug_collection",
      embeddingFunction: null,
    });

    console.log("Collection ID:", collection.id);

    const url =
      `http://localhost:8000/api/v2/tenants/default_tenant/databases/default_database/collections/${collection.id}/upsert`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ids: ["debug-1"],
        documents: ["Testing direct HTTP insertion"],
        embeddings: [[0.1, 0.2, 0.3]],
      }),
    });

    console.log("HTTP Status:", response.status);
    console.log("HTTP Response:", await response.text());

  } catch (error) {
    console.error("Error:", error);
  }
}

main();
