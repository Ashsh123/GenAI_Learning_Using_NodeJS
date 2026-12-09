
import express from "express";
import dotenv from "dotenv";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 2002;
const FLUX_API_KEY = process.env.FLUX_API_KEY?.trim();

const NVIDIA_ENDPOINT =
    "https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux.1-dev";

const GENERATED_DIR = path.join(process.cwd(), "generated");

// Middleware
app.use(express.json({ limit: "10mb" }));
app.use("/generated", express.static(GENERATED_DIR));

// Check API key
if (!FLUX_API_KEY) {
    console.error("Error: FLUX_API_KEY is missing in .env file.");
    process.exit(1);
}

// NVIDIA FLUX API request
async function callNvidiaAPI(payload) {
    console.log("----------------------------------");
    console.log("NVIDIA Image Generation Started");
    console.log("Endpoint:", NVIDIA_ENDPOINT);
    console.log("Model: FLUX.1-dev");
    console.log("----------------------------------");

    const response = await fetch(NVIDIA_ENDPOINT, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${FLUX_API_KEY}`,
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });

    const rawResponse = await response.text();

    console.log("NVIDIA HTTP Status:", response.status);

    let data;

    try {
        data = rawResponse ? JSON.parse(rawResponse) : {};
    } catch {
        data = { rawResponse };
    }

    if (!response.ok) {
        console.error("NVIDIA API Error:", data);

        const errorMessage =
            data?.detail ||
            data?.message ||
            data?.title ||
            data?.rawResponse ||
            `NVIDIA API request failed with status ${response.status}`;

        const error = new Error(errorMessage);
        error.status = response.status;
        throw error;
    }

    return data;
}

// Home page
app.get("/", (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>FLUX.1-dev Image Generation</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 40px auto;
            padding: 20px;
            background: #f3f4f6;
        }

        .container {
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        h2 {
            margin-top: 0;
        }

        textarea {
            width: 100%;
            min-height: 130px;
            padding: 12px;
            border: 1px solid #ccc;
            border-radius: 6px;
            font-size: 15px;
            resize: vertical;
        }

        button {
            margin-top: 15px;
            padding: 12px 22px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 15px;
        }

        button:disabled {
            background: #9ca3af;
            cursor: not-allowed;
        }

        #result {
            margin-top: 25px;
        }

        #result img {
            width: 100%;
            max-width: 600px;
            display: block;
            margin-top: 15px;
            border-radius: 8px;
        }

        .error {
            color: #dc2626;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        .success {
            color: #15803d;
        }

        .download-link {
            display: inline-block;
            margin-top: 15px;
            color: #2563eb;
        }
    </style>
</head>

<body>
    <div class="container">

        <h2>FLUX.1-dev Image Generation</h2>

        <p>Generate images using NVIDIA FLUX.1-dev API.</p>

        <form id="imageForm">

            <label for="prompt">
                <strong>Enter Image Prompt</strong>
            </label>

            <br><br>

            <textarea
                id="prompt"
                placeholder="A beautiful futuristic city at sunset, cinematic lighting, highly detailed..."
                required
            ></textarea>

            <button type="submit" id="generateBtn">
                Generate Image
            </button>

        </form>

        <div id="result"></div>

    </div>

    <script>
        const form = document.getElementById("imageForm");
        const result = document.getElementById("result");
        const button = document.getElementById("generateBtn");
        const promptInput = document.getElementById("prompt");

        form.addEventListener("submit", async (event) => {
            event.preventDefault();

            const prompt = promptInput.value.trim();

            if (!prompt) {
                result.innerHTML =
                    '<p class="error">Please enter an image prompt.</p>';
                return;
            }

            button.disabled = true;
            button.textContent = "Generating Image...";

            result.innerHTML = "<p>Please wait, generating your image...</p>";

            try {
                const response = await fetch("/image-generation", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ prompt })
                });

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "Image generation failed."
                    );
                }

                const image = document.createElement("img");
                image.src = data.imageUrl;
                image.alt = "Generated Image";

                const heading = document.createElement("h3");
                heading.textContent = "Generated Image";

                const download = document.createElement("a");
                download.href = data.imageUrl;
                download.download = data.fileName;
                download.textContent = "Download Image";
                download.className = "download-link";

                result.replaceChildren(heading, image, download);

            } catch (error) {
                const errorElement = document.createElement("p");
                errorElement.className = "error";
                errorElement.textContent = error.message;

                result.replaceChildren(errorElement);

            } finally {
                button.disabled = false;
                button.textContent = "Generate Image";
            }
        });
    </script>

</body>
</html>
    `);
});

// Text to Image API
app.post("/image-generation", async (req, res) => {
    try {
        const { prompt } = req.body || {};

        if (typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid image prompt.",
            });
        }

        console.log("\nImage generation started...");
        console.log("Prompt:", prompt.trim());

        // FLUX.1-dev request payload
        const payload = {
            prompt: prompt.trim(),
            mode: "base",
            cfg_scale: 5,
            width: 1024,
            height: 1024,
            seed: 0,
            steps: 50,
        };

        const data = await callNvidiaAPI(payload);

        // Extract generated image
        const base64Image = data?.artifacts?.[0]?.base64;

        if (
            typeof base64Image !== "string" ||
            !base64Image.trim()
        ) {
            console.error(
                "Unexpected NVIDIA API response:",
                JSON.stringify(data).slice(0, 1000)
            );

            throw new Error(
                "Image data not found in NVIDIA API response."
            );
        }

        // Create generated directory
        await mkdir(GENERATED_DIR, { recursive: true });

        // Save generated image
        const fileName = `image-${Date.now()}.jpg`;
        const filePath = path.join(GENERATED_DIR, fileName);

        const imageBuffer = Buffer.from(base64Image, "base64");

        if (!imageBuffer.length) {
            throw new Error("Generated image data is empty.");
        }

        await writeFile(filePath, imageBuffer);

        const imageUrl = `/generated/${fileName}`;

        console.log("Image generated successfully!");
        console.log("Saved at:", filePath);

        return res.status(200).json({
            success: true,
            message: "Image generated successfully.",
            fileName,
            imageUrl,
        });

    } catch (error) {
        console.error("Image Generation Error:", error.message);

        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
});

// Video generation placeholder
app.post("/video-generation", (req, res) => {
    return res.status(501).json({
        success: false,
        message: "Video generation is not integrated yet.",
    });
});

// Start server
app.listen(PORT, () => {
    console.log("----------------------------------");
    console.log(`FLUX Image Generation Server`);
    console.log(`Server running: http://localhost:${PORT}`);
    console.log("Model: FLUX.1-dev");
    console.log("----------------------------------");
});
