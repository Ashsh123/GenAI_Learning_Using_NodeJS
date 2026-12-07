// import express from 'express';
// import { GoogleGenAI } from "@google/genai";
// import { writeFileSync } from "node:fs";
// import dotenv from "dotenv";
// dotenv.config();

// const app = express();


// if (!process.env.GEMINI_API_KEY) {
//     throw new Error("GEMINI_API_KEY is missing. Check your .env file.");
// }

// const geminiApi = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY,
// });


// // Image generation through terminal
// async function generateImg() {
//     try {
//         const response = await geminiApi.interactions.create({
//             model: "gemini-3.1-flash-image",
//             input: "Generate a realistic image of a football player standing in a football stadium, wearing a jersey, with a crowd in the background and dramatic stadium lighting.",
//             response_format: {
//                 type: "image",
//                 mime_type: "image/jpeg",
//                 aspect_ratio: "1:1",
//                 image_size: "1K",
//             },
//         });

//         const generatedImage = response.output_image;

//         if (!generatedImage?.data) {
//             throw new Error("No image data received from Gemini.");
//         }

//         const imageBuffer = Buffer.from(
//             generatedImage.data,
//             "base64"
//         );

//         writeFileSync("man.jpeg", imageBuffer);

//         console.log("Image generated successfully!");
//         console.log("Image saved as man.jpeg");

//     } catch (error) {
//         console.error("Image Generation Error:", error.message);
//     }
// }

// generateImg();



import express from 'express';
import { GoogleGenAI } from "@google/genai";
import { writeFileSync } from "node:fs";
import dotenv from "dotenv";
dotenv.config();

const app = express();


if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing. Check your .env file.");
}

const geminiApi = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});


// // Image generation through terminal
// async function generateImg() {
//     try {
//         const response = await geminiApi.interactions.create({
//             model: "gemini-3.1-flash-image",
//             input: "Generate a realistic image of a football player standing in a football stadium, wearing a jersey, with a crowd in the background and dramatic stadium lighting.",
//             response_format: {
//                 type: "image",
//                 mime_type: "image/jpeg",
//                 aspect_ratio: "1:1",
//                 image_size: "1K",
//             },
//         });

//         const generatedImage = response.output_image;

//         if (!generatedImage?.data) {
//             throw new Error("No image data received from Gemini.");
//         }

//         const imageBuffer = Buffer.from(
//             generatedImage.data,
//             "base64"
//         );

//         writeFileSync("man.jpeg", imageBuffer);

//         console.log("Image generated successfully!");
//         console.log("Image saved as man.jpeg");

//     } catch (error) {
//         console.error("Image Generation Error:", error.message);
//     }
// }

// generateImg();


// // image generation through UI

app.get('/', async (req, res)=>{
     try {
        const response = await geminiApi.interactions.create({
            model: "gemini-3.1-flash-image",
            input: "Generate a realistic image of a football player standing in a football stadium, wearing a jersey, with a crowd in the background and dramatic stadium lighting.",
            response_format: {
                type: "image",
                mime_type: "image/jpeg",
                aspect_ratio: "1:1",
                image_size: "1K",
            },
        });

        const generatedImage = response.output_image;

        if (!generatedImage?.data) {
            throw new Error("No image data received from Gemini.");
        }

        const imageBuffer = Buffer.from(
            generatedImage.data,
            "base64"
        );

        writeFileSync("man.jpeg", imageBuffer);

        console.log("Image generated successfully!");
        console.log("Image saved as man.jpeg");

    } catch (error) {
        console.error("Image Generation Error:", error.message);
    }
})

app.post('image-generation',async(req, res)=>{

})

app.listen(3000,()=>{
    console.log('server is running successful');
})