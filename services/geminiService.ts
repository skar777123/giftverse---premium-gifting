import { GoogleGenAI, Type } from "@google/genai";
import { AiSuggestion, UserPreferences } from "../types";

// Helper to safely get the API key
const getApiKey = (): string | undefined => {
  return process.env.API_KEY;
};

export const getGiftRecommendations = async (prefs: UserPreferences): Promise<AiSuggestion[]> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.error("API Key missing");
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    I am looking for gift ideas for a ${prefs.age} year old ${prefs.recipientRelation} who is interested in ${prefs.interests}.
    My budget is roughly ${prefs.budget}.
    
    Please suggest 4 specific types of products that would be good gifts. 
    For each suggestion, provide a 'productName' (e.g., 'Giant Cuddly Bear', 'Red Rose Bouquet', 'Personalized Couple Frame'), 
    a 'suggestedCategory' (must be one of: Teddy Bears, Bouquets, Frames, Jewelry, Accessories, Watches, Small Gifts),
    and a short 'reason' why it fits.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              productName: { type: Type.STRING },
              suggestedCategory: { type: Type.STRING },
              reason: { type: Type.STRING }
            },
            required: ["productName", "suggestedCategory", "reason"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as AiSuggestion[];
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Return empty array or throw based on app needs, here we return empty to handle gracefully in UI
    return [];
  }
};