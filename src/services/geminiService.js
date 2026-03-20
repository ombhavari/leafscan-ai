import { GoogleGenAI } from '@google/genai';

export const analyzePlantImage = async (base64DataUrl, apiKey) => {
  if (!apiKey) throw new Error("Gemini API Key is required.");

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const match = base64DataUrl.match(/^data:(image\/[a-z]+);base64,(.+)$/);
    if (!match) throw new Error("Invalid image format.");
    
    const mimeType = match[1];
    const base64Data = match[2];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          inlineData: {
            data: base64Data,
            mimeType: mimeType
          }
        },
        "Analyze this plant image and identify any diseases."
      ],
      config: {
        systemInstruction: `You are an Agricultural AI Specialist. \nAnalyze the image of a plant. Return ONLY valid JSON with no markdown wrapping.\n{\n  "disease": "Name of disease or 'Healthy'",\n  "confidence": "Percentage (e.g., '93%')",\n  "symptoms": "Brief description of the symptoms",\n  "treatment": ["Organic treatment step 1", "Organic treatment step 2"]\n}`,
        responseMimeType: "application/json",
        temperature: 0.4,
      }
    });

    let text = response.text;
    if (!text && response.candidates && response.candidates[0] && response.candidates[0].content && response.candidates[0].content.parts) {
      text = response.candidates[0].content.parts[0].text;
    }

    try {
      if (!text) throw new Error("Empty response from model");
      return JSON.parse(text);
    } catch (parseError) {
      console.error("Parse Error on text:", text);
      throw new Error("Failed to parse valid JSON from the model response.");
    }
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error(error.message || "Failed to analyze image");
  }
};
