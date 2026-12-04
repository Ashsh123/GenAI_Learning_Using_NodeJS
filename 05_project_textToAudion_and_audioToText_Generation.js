
import express from "express";
import dotenv from "dotenv";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 2002;

const UPLOAD_DIR = path.join(process.cwd(), "uploads");

// Create uploads folder automatically
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Check API Key
if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY missing in .env");
}

// Initialize Gemini
// Gemini Initialization
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
        apiVersion: "v1beta"
    }
});

// Models
const TEXT_MODEL =
    process.env.GEMINI_TEXT_MODEL || "gemini-3.5-flash-lite";

const TTS_MODEL =
    process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts";

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve generated files
app.use("/uploads", express.static(UPLOAD_DIR));

// Multer configuration
const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 20 * 1024 * 1024
    },

    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith("audio/")) {
            return cb(new Error("Please upload a valid audio file."));
        }

        cb(null, true);
    }
});


// ============================================
// HOME PAGE - HTML + CSS + JAVASCRIPT
// ============================================

app.get("/", (req, res) => {

    res.send(`

<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>GenAI Audio Studio</title>

<style>

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f6fb;
    color: #202438;
    min-height: 100vh;
}

.container {
    max-width: 1150px;
    margin: auto;
    padding: 25px;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 24px;
    font-weight: bold;
    color: #5548cf;
}

.status {
    background: #e5f8ed;
    color: #159653;
    padding: 9px 15px;
    border-radius: 20px;
    font-size: 12px;
}

.hero {
    text-align: center;
    padding: 60px 10px 45px;
}

.hero .tag {
    color: #6255df;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 2px;
}

.hero h1 {
    font-size: 42px;
    margin: 15px 0;
}

.hero p {
    color: #777e90;
    line-height: 1.6;
}

.cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 25px;
}

.card {
    background: white;
    padding: 28px;
    border-radius: 16px;
    box-shadow: 0 5px 25px rgba(0,0,0,0.04);
}

.card-heading {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 25px;
}

.card-icon {
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    font-size: 23px;
}

.blue {
    background: #e9eaff;
}

.green {
    background: #e3f8ed;
}

.card-heading h2 {
    font-size: 20px;
    margin-bottom: 6px;
}

.card-heading p {
    color: #8a90a0;
    font-size: 13px;
}

label {
    display: block;
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 10px;
}

textarea, select, input {
    width: 100%;
    border: 1px solid #e1e4ed;
    padding: 13px;
    border-radius: 9px;
    outline: none;
    font-size: 14px;
    background: white;
}

textarea {
    min-height: 150px;
    resize: vertical;
    margin-bottom: 20px;
}

textarea:focus, select:focus {
    border-color: #6559df;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-bottom: 22px;
}

button {
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 9px;
    background: #5b50d9;
    color: white;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.2s;
}

button:hover {
    background: #4438bd;
}

button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.upload-box {
    border: 2px dashed #d4d5e9;
    padding: 30px 15px;
    border-radius: 12px;
    text-align: center;
    margin-bottom: 15px;
    background: #fafaff;
}

.upload-box input {
    margin-bottom: 12px;
}

.upload-box small {
    display: block;
    margin-top: 10px;
    color: #9095a5;
}

.result {
    margin-top: 25px;
    padding: 20px;
    background: #f7f7ff;
    border-radius: 12px;
}

.result h3 {
    font-size: 16px;
    margin-bottom: 15px;
}

audio {
    width: 100%;
    margin-bottom: 15px;
}

.download-btn {
    display: inline-block;
    padding: 11px 16px;
    background: #e7e5ff;
    color: #5044c9;
    text-decoration: none;
    border-radius: 8px;
    font-size: 13px;
    font-weight: bold;
    margin-top: 12px;
}

.filename {
    font-size: 11px;
    color: #888;
    margin-top: 12px;
    word-break: break-all;
}

.transcript {
    background: white;
    border: 1px solid #e5e5ee;
    padding: 15px;
    border-radius: 8px;
    line-height: 1.7;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    max-height: 250px;
    overflow-y: auto;
}

.message {
    margin-top: 20px;
    padding: 15px;
    border-radius: 8px;
}

.success {
    background: #e7f7ed;
    color: #16864c;
}

.error {
    background: #ffeded;
    color: #c62828;
}

.hidden {
    display: none;
}

footer {
    text-align: center;
    color: #999;
    padding: 40px 10px 15px;
    font-size: 13px;
}

@media(max-width: 768px) {

    .cards {
        grid-template-columns: 1fr;
    }

    .hero h1 {
        font-size: 32px;
    }

    .card {
        padding: 20px;
    }
}

@media(max-width: 450px) {

    .form-row {
        grid-template-columns: 1fr;
    }

}

</style>

</head>

<body>

<div class="container">

    <header>

        <div class="logo">
            ✦ GenAI Studio
        </div>

        <span class="status">
            ● AI Powered
        </span>

    </header>


    <section class="hero">

        <span class="tag">
            GENERATIVE AI PROJECT
        </span>

        <h1>AI Audio Studio</h1>

        <p>
            Convert text into natural speech and audio into text using Gemini AI.
        </p>

    </section>


    <main class="cards">


        <!-- TEXT TO AUDIO -->

        <section class="card">

            <div class="card-heading">

                <div class="card-icon blue">
                    🔊
                </div>

                <div>
                    <h2>Text to Audio</h2>
                    <p>Convert your text into natural voice.</p>
                </div>

            </div>


            <form id="ttsForm">

                <label>Enter your text</label>

                <textarea
                    id="textInput"
                    placeholder="Write something you want to convert into speech..."
                    required
                ></textarea>


                <div class="form-row">

                    <div>

                        <label>Select Voice</label>

                        <select id="voice">

                            <option value="Kore">Kore</option>
                            <option value="Puck">Puck</option>
                            <option value="Charon">Charon</option>
                            <option value="Fenrir">Fenrir</option>
                            <option value="Aoede">Aoede</option>

                        </select>

                    </div>


                    <div>

                        <label>Voice Style</label>

                        <select id="style">

                            <option value="Clear and natural">Natural</option>
                            <option value="Cheerful and friendly">Friendly</option>
                            <option value="Professional and confident">Professional</option>
                            <option value="Calm and relaxed">Calm</option>

                        </select>

                    </div>

                </div>


                <button type="submit" id="ttsButton">
                    ✨ Generate Audio
                </button>

            </form>


            <div id="audioResult" class="result hidden">

                <h3>Generated Audio</h3>

                <audio id="audioPlayer" controls></audio>

                <br>

                <a
                    id="audioDownload"
                    class="download-btn"
                    download
                >
                    ⬇ Download WAV
                </a>

                <p id="audioFilename" class="filename"></p>

            </div>

        </section>



        <!-- AUDIO TO TEXT -->

        <section class="card">

            <div class="card-heading">

                <div class="card-icon green">
                    🎙️
                </div>

                <div>
                    <h2>Audio to Text</h2>
                    <p>Convert your audio into written text.</p>
                </div>

            </div>


            <form id="sttForm">

                <label>Upload Audio File</label>

                <div class="upload-box">

                    <input
                        type="file"
                        id="audioInput"
                        accept="audio/*"
                        required
                    >

                    <small>
                        MP3, WAV, M4A and other supported audio formats
                    </small>

                </div>

                <p id="selectedFile"></p>


                <button type="submit" id="sttButton">
                    ✨ Transcribe Audio
                </button>

            </form>


            <div id="transcriptResult" class="result hidden">

                <h3>Generated Transcript</h3>

                <div id="transcriptText" class="transcript"></div>

                <a
                    id="transcriptDownload"
                    class="download-btn"
                    download
                >
                    ⬇ Download TXT
                </a>

                <p id="transcriptFilename" class="filename"></p>

            </div>

        </section>

    </main>


    <div id="message" class="message hidden"></div>


    <footer>
        Powered by Google Gemini AI | Node.js & Express
    </footer>

</div>


<script>


// ============================================
// COMMON FUNCTIONS
// ============================================

const message = document.getElementById("message");

function showMessage(text, isError = false) {

    message.textContent = text;

    message.classList.remove("hidden", "success", "error");

    message.classList.add(isError ? "error" : "success");

}

function hideMessage() {

    message.classList.add("hidden");

}



// ============================================
// 1. TEXT TO AUDIO
// ============================================

const ttsForm = document.getElementById("ttsForm");

const ttsButton = document.getElementById("ttsButton");

ttsForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    hideMessage();

    const text = document.getElementById("textInput").value;

    const voice = document.getElementById("voice").value;

    const style = document.getElementById("style").value;

    const result = document.getElementById("audioResult");

    ttsButton.disabled = true;

    ttsButton.textContent = "Generating Audio...";

    result.classList.add("hidden");


    try {

        const response = await fetch("/api/text-to-audio", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text,
                voice,
                style
            })

        });


        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Audio generation failed");
        }


        // Audio Player

        const audioPlayer = document.getElementById("audioPlayer");

        audioPlayer.src = data.audioUrl;

        audioPlayer.load();


        // Download Button

        const download = document.getElementById("audioDownload");

        download.href = data.downloadUrl;

        download.download = data.filename;


        // File Information

        document.getElementById("audioFilename").textContent =
            "Saved file: uploads/" + data.filename;


        result.classList.remove("hidden");

        showMessage(data.message);


    } catch (error) {

        showMessage(error.message, true);

    } finally {

        ttsButton.disabled = false;

        ttsButton.textContent = "✨ Generate Audio";

    }

});



// ============================================
// 2. AUDIO TO TEXT
// ============================================

const audioInput = document.getElementById("audioInput");

const sttButton = document.getElementById("sttButton");

const sttForm = document.getElementById("sttForm");


// Selected File Name

audioInput.addEventListener("change", () => {

    const file = audioInput.files[0];

    document.getElementById("selectedFile").textContent =
        file ? "Selected: " + file.name : "";

});


// Submit Audio

sttForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    hideMessage();

    const file = audioInput.files[0];

    if (!file) {

        showMessage("Please select an audio file.", true);

        return;

    }


    const formData = new FormData();

    formData.append("audio", file);


    const result = document.getElementById("transcriptResult");

    sttButton.disabled = true;

    sttButton.textContent = "Transcribing Audio...";

    result.classList.add("hidden");


    try {

        const response = await fetch("/api/audio-to-text", {

            method: "POST",

            body: formData

        });


        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message || "Transcription failed");

        }


        // Display Transcript

        document.getElementById("transcriptText").textContent =
            data.transcript;


        // Download TXT

        const download = document.getElementById("transcriptDownload");

        download.href = data.downloadUrl;

        download.download = data.filename;


        // File Information

        document.getElementById("transcriptFilename").textContent =
            "Saved file: uploads/" + data.filename;


        result.classList.remove("hidden");

        showMessage(data.message);


    } catch (error) {

        showMessage(error.message, true);

    } finally {

        sttButton.disabled = false;

        sttButton.textContent = "✨ Transcribe Audio";

    }

});


</script>

</body>

</html>

    `);

});



// ============================================
// 1. TEXT TO AUDIO API
// ============================================

app.post("/api/text-to-audio", async (req, res) => {

    try {

        const {
            text,
            voice = "Kore",
            style = "Clear and natural"
        } = req.body;


        if (!text || typeof text !== "string" || !text.trim()) {

            return res.status(400).json({

                success: false,
                message: "Please enter some text."

            });

        }


        // Gemini Text-to-Speech

        const interaction = await ai.interactions.create({
            model: TTS_MODEL,
            input: [
                {
                    type: "user_input",
                    content: [
                        {
                            type: "text",
                            text: text.trim(),
                            annotations: [
                                {
                                    type: "speech_metadata",
                                    style
                                }
                            ]
                        }
                    ]
                }
            ],
            response_format: {
                type: "audio"
            },
            generation_config: {
                speech_config: [
                    {
                        voice
                    }
                ]
            }
        });
        if (!interaction.output_audio?.data) {
            throw new Error("Gemini did not return audio data.");
        }

        // Convert Base64 to Buffer
        const audioBuffer = Buffer.from(
            interaction.output_audio.data,
            "base64"
        );

        // Generate Unique File Name
        const filename = `audio-${randomUUID()}.wav`;
        const outputPath = path.join(UPLOAD_DIR, filename);

        // Save Audio File
        fs.writeFileSync(outputPath, audioBuffer);
        res.json({
            success: true,
            message: "Audio generated successfully!",
            filename,
            audioUrl: `/uploads/${filename}`,
            downloadUrl: `/uploads/${filename}`
        });
    } catch (error) {
        console.error("Text to Audio Error:", error);
        res.status(error.status || 500).json({
            success: false,
            message: error.message
        });
    }
});

// ============================================
// 2. AUDIO TO TEXT API
// ============================================
app.post(
    "/api/audio-to-text",
    upload.single("audio"),
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Please upload an audio file."
                });
            }

            // Send Audio to Gemini
            const response = await ai.models.generateContent({
                model: TEXT_MODEL,
                contents: [
                    {
                        inlineData: {
                            data: req.file.buffer.toString("base64"),
                            mimeType: req.file.mimetype
                        }
                    },
                    "Transcribe this audio accurately. Preserve the original spoken language. Return only the transcript."
                ]
            });

            const transcript = response.text;
            if (!transcript) {
                throw new Error("No transcript returned by Gemini.");
            }

            // Generate TXT File Name
            const filename = `transcript-${randomUUID()}.txt`;
            const outputPath = path.join(UPLOAD_DIR, filename);

            // Save Transcript
            fs.writeFileSync(
                outputPath,
                transcript,
                "utf8"
            );

            res.json({
                success: true,
                message: "Audio transcribed successfully!",
                originalFile: req.file.originalname,
                filename,
                transcript,
                downloadUrl: `/uploads/${filename}`
            });
        } catch (error) {
            console.error("Audio to Text Error:", error);
            res.status(error.status || 500).json({
                success: false,
                message: error.message
            });
        }
    }
);

// ============================================
// ERROR HANDLING
// ============================================

app.use((error, req, res, next) => {
    console.error("Server Error:", error);
    const status = error instanceof multer.MulterError ? 400 : 500;
    res.status(status).json({
        success: false,
        message: error.message
    });
});


// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("GenAI Audio Studio Started!");
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Text Model: ${TEXT_MODEL}`);
    console.log(`TTS Model: ${TTS_MODEL}`);
    console.log(`Uploads: ${UPLOAD_DIR}`);
    console.log("--------------------------------");
});
