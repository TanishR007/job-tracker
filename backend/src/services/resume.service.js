import { extractText } from "../utils/pdfExtractor.js";
import { geminiAnalysis } from "../utils/gemini.js";
import { buildResumePrompt } from "../prompts/resumePrompt.js";

export const matchresume = async (file, jobDescription) =>{
    if(!file){
        throw new Error("Resume is required");
    }

    if(!jobDescription){
        throw new Error("Job description is required");
    }

    const resumeText = await extractText(file);

    const prompt = buildResumePrompt(resumeText, jobDescription);

    const analysis = await geminiAnalysis(prompt);

    return analysis;
}