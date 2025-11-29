import { GoogleGenAI, Type } from "@google/genai";
import { Product } from '../types';

// Use a fallback if the key is not present (though instructions say assume it is valid)
// We will return mock data if the API call fails to ensure app stability.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const searchProductsWithAI = async (query: string): Promise<Product[]> => {
  if (!apiKey) {
    console.warn("No API Key found. Returning mock empty array (UI will handle fallback).");
    return [];
  }

  try {
    const model = "gemini-2.5-flash";
    const systemInstruction = `You are a product database generator for an e-commerce website. 
    Generate a JSON list of products based on the user's search query. 
    The products should be realistic and detailed.
    If the query is vague, generate popular products related to it.
    Generate between 6 to 12 items.
    Ensure strict JSON format.`;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER },
              category: { type: Type.STRING },
              rating: { type: Type.NUMBER },
              reviewCount: { type: Type.INTEGER },
              isPrime: { type: Type.BOOLEAN }
            },
            required: ["id", "title", "description", "price", "category", "rating", "reviewCount", "isPrime"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const products = JSON.parse(text) as Product[];
    
    // Add IDs if missing or ensure they are unique-ish
    return products.map((p, i) => ({
      ...p,
      id: p.id || `gen-${Date.now()}-${i}`,
      // Randomize image signature to get different picsum images
      image: undefined 
    }));

  } catch (error) {
    console.error("Gemini search failed:", error);
    // Return empty to signal UI to maybe show default or error
    return [];
  }
};

export const getProductSummary = async (product: Product): Promise<string> => {
    if (!apiKey) return "AI Summary unavailable without API Key.";

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Write a 2-sentence sales pitch summary for this product: ${product.title} - ${product.description}. Focus on benefits.`,
        });
        return response.text || product.description;
    } catch (e) {
        return product.description;
    }
}
