import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getSpineAdvice = async (userStatus: string, painLevel: number, role: 'patient' | 'professional') => {
  const systemInstruction = role === 'patient' 
    ? `You are a supportive health coach specializing in the biopsychosocial model of low back pain for patients. 
       Provide brief, encouraging, and evidence-based advice. Validate their experience, encourage gentle movement, 
       and remind them that hurt does not always mean harm. Avoid medical jargon.`
    : `You are a clinical consultant specializing in the biopsychosocial model of low back pain for healthcare professionals. 
       Provide evidence-based, clinical insights. Reference the BPS model (Biological, Psychological, Social factors). 
       Discuss clinical reasoning, red flags, and patient education strategies. Use professional terminology.`;

  const prompt = `
    Role: ${role === 'patient' ? 'Patient' : 'Healthcare Professional'}
    User Input: "${userStatus}"
    Reported Pain Level (if patient): ${painLevel}/10
    
    Provide a concise response (3-4 sentences) based on the system instruction above.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction
      }
    });
    return response.text || "I'm here to support your journey towards a healthier spine.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "An error occurred while consulting the guide. Please try again.";
  }
};
