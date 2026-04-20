import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY || "" 
});

export const MODELS = {
  TRANSFORM: "gemini-2.5-flash-image",
  STORY: "gemini-3-flash-preview",
};

export interface CartoonStyle {
  id: string;
  name: string;
  prompt: string;
  premium?: boolean;
}

export const CARTOON_STYLES: CartoonStyle[] = [
  { id: 'classic', name: 'Classic Toon', prompt: 'Transform into a vibrant, clean-lined 2D cartoon character, high quality, flat shading.' },
  { id: 'anime', name: 'Anime Style', prompt: 'Transform into a modern high-quality anime character, detailed eyes, soft lighting, vibrant colors.' },
  { id: 'brutal', name: 'Grunge Comic', prompt: 'Transform into a gritty, hand-inked comic book character, heavy lines, hatch shading, dramatic.' },
  { id: 'pixels', name: 'Pixel Art', prompt: 'Transform into a detailed 32-bit pixel art character, nostalgic, vibrant.' },
  { id: 'premium-3d', name: '3D Render (Premium)', prompt: 'Transform into a high-end 3D animated character, cinematic lighting, sub-surface scattering, cute features.', premium: true },
];

export async function cartoonifyImage(imageBase64: string, stylePrompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: MODELS.TRANSFORM,
      contents: {
        parts: [
          { inlineData: { data: imageBase64, mimeType: "image/png" } },
          { text: `${stylePrompt} Retain the likeness and key features of the person in the image. Output only the transformed image.` }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned from Gemini");
  } catch (error) {
    console.error("Cartoonify error:", error);
    throw error;
  }
}

export async function generateVoiceoverScript(imageBase64: string, style: string) {
  try {
    const response = await ai.models.generateContent({
      model: MODELS.STORY,
      contents: {
        parts: [
          { inlineData: { data: imageBase64, mimeType: "image/png" } },
          { text: `Based on this cartoonified person in ${style} style, write a fun, catchy 5-10 second script for a video voiceover. Keep it high energy!` }
        ]
      }
    });

    return response.text || "Hello everyone, it's ZED-ify time!";
  } catch (error) {
    console.error("Script generation error:", error);
    return "Time to get cartoonified!";
  }
}
