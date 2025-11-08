
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        transcript: {
            type: Type.ARRAY,
            description: "Diarized transcript of the call, with speaker labels.",
            items: {
                type: Type.OBJECT,
                properties: {
                    speaker: { type: Type.STRING, description: "Label for the speaker, e.g., 'Salesperson' or 'Prospect'." },
                    text: { type: Type.STRING, description: "The transcribed text for this part of the conversation." },
                    timestamp: { type: Type.STRING, description: "The start time of this speech segment, in MM:SS format." },
                },
                required: ['speaker', 'text', 'timestamp'],
            },
        },
        sentimentData: {
            type: Type.ARRAY,
            description: "Analysis of sentiment and engagement over the duration of the call.",
            items: {
                type: Type.OBJECT,
                properties: {
                    timestamp: { type: Type.STRING, description: "Timestamp for the data point, in MM:SS format, at regular intervals (e.g., every 15 seconds)." },
                    engagement: { type: Type.NUMBER, description: "An engagement score from 1 (low) to 10 (high) for this point in the call." },
                    sentiment: { type: Type.STRING, description: "Overall sentiment for this segment: 'Positive', 'Neutral', or 'Negative'." },
                },
                required: ['timestamp', 'engagement', 'sentiment'],
            },
        },
        coachingCard: {
            type: Type.OBJECT,
            description: "AI-generated coaching feedback for the salesperson.",
            properties: {
                strengths: {
                    type: Type.ARRAY,
                    description: "Exactly 3 bullet points on what the salesperson did well.",
                    items: { type: Type.STRING },
                },
                opportunities: {
                    type: Type.ARRAY,
                    description: "Exactly 3 bullet points on missed opportunities or areas for improvement.",
                    items: { type: Type.STRING },
                },
            },
            required: ['strengths', 'opportunities'],
        },
    },
    required: ['transcript', 'sentimentData', 'coachingCard'],
};


export const analyzeSalesCall = async (audioBase64: string, mimeType: string): Promise<AnalysisResult> => {
    try {
        const prompt = `
You are an expert sales coach AI. Analyze the following sales call audio. Provide a detailed analysis in JSON format.
The analysis must include:
1.  A diarized transcript, identifying the 'Salesperson' and the 'Prospect'. Assume the first distinct voice is the salesperson.
2.  A sentiment analysis timeline, providing an engagement score (from 1-10) and sentiment ('Positive', 'Neutral', 'Negative') for every 15-30 second interval of the call.
3.  A coaching card with exactly three constructive strengths and three actionable missed opportunities for the salesperson.
Your entire response must be a single JSON object that conforms to the provided schema.
`;

        const audioPart = {
            inlineData: {
                data: audioBase64,
                mimeType: mimeType,
            },
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: { parts: [{ text: prompt }, audioPart] },
            config: {
                responseMimeType: 'application/json',
                responseSchema: analysisSchema,
            }
        });

        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);
        
        return result as AnalysisResult;

    } catch (error) {
        console.error("Error analyzing sales call:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to get analysis from AI: ${error.message}`);
        }
        throw new Error("An unknown error occurred while analyzing the call.");
    }
};
