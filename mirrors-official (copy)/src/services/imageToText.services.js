import ApiError from "../utils/apiError.js";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import fs from "fs/promises";

export async function imgToText(filename ,  description) {
  const imagePath = path.resolve("public/uploads", `${filename}`);
  console.log(imagePath);
  if (!imagePath) {
    console.log("Image path is invalid");
    throw new ApiError("Unable to save image", 400);
  }
  const base64Image = await fs.readFile(imagePath, { encoding: "base64" });
  if (!base64Image) {
    throw new ApiError("Unable to convert image to base64", 500);
  }
  console.log("Image converted to base64");
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  console.log("GoogleGenAI initialized");
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64Image,
      },
    },
    { text: `
        here is bit description about image:
        ${description}
        generate a detailed caption for this image by 
        using above description if it is provided otherwise 
        generate a detailed caption by analyzing the image and
        describing every object in the image.  
      ` },
  ];
  console.log("content object is  created")
  try {
    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents:contents,
    });
    console.log("image is sented to gemini api");
    return {
        success: true,
        message: result?.text || "No text generated",
    }
  } catch (error) {
    throw new ApiError(error.message || "Internal server error", 500);
  }
}
