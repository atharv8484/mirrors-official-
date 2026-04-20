import { GoogleGenAI } from "@google/genai";
import ApiError from "../utils/apiError.js";

export async function generateEmbeddings(imageCaption) {
    console.log("at generateEmbeddings function");
    if(!imageCaption || imageCaption === "No text generated"){
        throw new ApiError("unable to save image failed  at genrating caption" , 500)
    }
    console.log("image caption is valid");  
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    console.log("GoogleGenAI initialized for embeddings");
    try {
        const response = await ai.models.embedContent({
            model: 'gemini-embedding-001',
            contents:imageCaption,
        });
        console.log("embeddings generated successfully");
        console.log(response);
        return {
            success: true,
            message: response.embeddings ,
        }
    } catch (error) {
        console.log("error at generating embeddings", error.message||error);
        throw new ApiError(error.message || "Internal server error", 500);
    }
}