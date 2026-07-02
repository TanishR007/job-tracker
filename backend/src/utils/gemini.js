import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env.js";


export async function geminiAnalysis(prompt){
    if(!env.GEMINI_API_KEY){
    throw new Error("Api key not found");
}

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
});
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if(!jsonMatch){
        throw new Error("No JSON found in gemini");
    }

    return JSON.parse(jsonMatch[0]);
}