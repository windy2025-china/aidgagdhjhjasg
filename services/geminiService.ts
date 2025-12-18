import { GoogleGenAI } from "@google/genai";
import { ArtStyle, StyleConfig } from "../types";

// Helper to convert File to Base64
export const fileToGenerativePart = async (file: File): Promise<{ mimeType: string; data: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Extract the actual base64 data (remove data:image/xxx;base64, prefix)
      const base64Data = base64String.split(',')[1];
      resolve({
        mimeType: file.type,
        data: base64Data
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const transformImage = async (
  imageFile: File,
  styleConfig: StyleConfig
): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("缺少 API 密钥。请检查您的环境配置。");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Prepare image part
    const imagePart = await fileToGenerativePart(imageFile);

    // Prepare prompt
    // We use gemini-2.5-flash-image for general image editing tasks as per guidelines
    const model = 'gemini-2.5-flash-image';
    const prompt = `${styleConfig.promptModifier} Maintain the main subject and composition of the original image but completely change the artistic style.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
            imagePart,
            { text: prompt }
        ]
      },
      config: {
        // Optional: reduce temperature for more adherence to the original composition if needed, 
        // but default usually works well for creative style transfer.
        generationConfig: {
            temperature: 0.8, 
        }
      }
    });

    // Check candidates for image
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const parts = candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
           return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("模型未生成图片。");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};