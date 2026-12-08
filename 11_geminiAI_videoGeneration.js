
import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PORT = process.env.PORT || 3000;

if (!process.env.GOOGLE_CLOUD_PROJECT) {
    throw new Error("GOOGLE_CLOUD_PROJECT is missing in .env");
}

const geminiAI = new GoogleGenAI({
    vertexai: true,
    project: process.env.GOOGLE_CLOUD_PROJECT,
    location: process.env.GOOGLE_CLOUD_LOCATION || "global",
});

app.get("/", (req, res) => {
    res.send(`
        <h2>AI Video Generation</h2>
        <form action="/generate" method="POST">
            <input
                type="text"
                name="videoText"
                placeholder="Enter your video prompt"
                required
            />
            <button type="submit">Generate Video</button>
        </form>
    `);
});

app.post("/generate", async (req, res) => {
    try {
        const prompt = req.body.videoText;
        if (!prompt) {
            return res.status(400).send("Please enter a prompt.");
        }
        res.send("Video generation started. Check the server terminal.");
        await main(prompt);
    } catch (error) {
        console.error("Route Error:", error);
    }
});

async function main(prompt) {
    try {
        let operation = await geminiAI.models.generateVideos({
            model: "veo-3.1-fast-generate-001",
            source: {
                prompt: prompt,
            },
            config: {
                numberOfVideos: 1,
                aspectRatio: "16:9",
            },
        });

        console.log("Video generation started...");

        while (!operation.done) {
            console.log("Video is generating...");
            await new Promise(resolve => setTimeout(resolve, 10000));
            operation = await geminiAI.operations.get({
                operation: operation,
            });
        }

        const videos = operation.response?.generatedVideos;

        if (!videos?.length) {
            throw new Error("No video generated.");
        }

        for (let i = 0; i < videos.length; i++) {
            await geminiAI.files.download({
                file: videos[i].video,
                downloadPath: `video${i + 1}.mp4`,
            });

            console.log(`Video saved: video${i + 1}.mp4`);
        }

    } catch (error) {
        console.error("Video Generation Error:", error);
    }
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
