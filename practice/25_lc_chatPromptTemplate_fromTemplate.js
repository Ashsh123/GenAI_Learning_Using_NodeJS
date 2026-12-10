import {ChatGoogleGenerativeAI} from '@langchain/google-genai';
import {ChatPromptTemplate} from '@langchain/core/prompts';
import dotenv from 'dotenv';
dotenv.config();

const ai = new ChatGoogleGenerativeAI({
    model:'gemini-3.5-flash-lite',
    apiKey: process.env.GEMINI_API_KEY,
    temperature:0.01  
})

try {
    // step-1 Generate prompt using fromTemplate
    const prompt = ChatPromptTemplate.fromTemplate(
        "Tell me about {topic} in {word} words"
    )
     const formatmsg = await prompt.formatMessages({
        topic:"AI/ML",
        word:100
     })

     const response = await ai.stream(formatmsg);
    for await (const chunks of response){
        console.log(chunks.content);
        
    }
     
     

} catch (error) {
    console.error("Gemini Error: ",error);
    
}

