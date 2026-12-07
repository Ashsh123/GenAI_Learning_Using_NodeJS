import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import express from 'express';
import multer from 'multer'; 
dotenv.config();

const geminiAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})

async function readImage() {

    const base64Img = readFileSync("MERNFullStackTrainingBanners1.png", {
        encoding: "base64"
    })
    const response = await geminiAI.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:[
            {
                inlineData:{
                    mimeType:"image/png",
                    data:base64Img
                },
            },
            {text:"read text from this image"}
        ]
    })
    console.log(response.text)
}

readImage();

