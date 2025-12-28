
import { GoogleGenAI } from "@google/genai";

/**
 * Hàm giải thích câu hỏi sử dụng Gemini 3 Flash
 */
export const getAIExtraExplanation = async (question: string, answer: string, unit: string) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return "AI explanation is unavailable.";
  
  const ai = new GoogleGenAI({ apiKey: apiKey });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bạn là cô giáo tiếng Anh Mrs. Hương. Hãy giải thích ngắn (1-2 câu) bằng tiếng Việt cho học sinh lớp 6 về câu: "${question}". Đáp án đúng: "${answer}". Nội dung: Global Success 6, ${unit}.`,
    });
    return response.text || "Học tốt nhé em!";
  } catch (error) {
    console.error("Explanation Error:", error);
    return "Hãy chú ý cấu trúc này nhé!";
  }
};

/**
 * Hàm tạo ảnh thẻ AI sử dụng Gemini 3 Pro Image
 */
export const beautifyPortrait = async (base64Image: string) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please select an API Key.");
  }
  
  // Create a new instance right before the call to use the latest key from the dialog
  const ai = new GoogleGenAI({ apiKey: apiKey });
  const cleanBase64 = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [
        { inlineData: { data: cleanBase64, mimeType: 'image/jpeg' } },
        { 
          text: `TRANSFORM this image into a professional Vietnamese secondary school student (Grade 6) ID photo.
          
          STRICT REQUIREMENTS:
          1. IDENTITY: Face must be 100% recognizable. Do not change features.
          2. ATTIRE: Replace clothes with a formal WHITE student shirt (sơ mi trắng) and a neat RED SCARF (khăn quàng đỏ).
          3. POSE: Front-facing, head straight.
          4. BACKGROUND: Solid light blue background.
          5. QUALITY: Natural skin smoothing, studio lighting.
          
          Output ONLY the image data.`
        }
      ]
    }
  });
  
  const candidate = response.candidates?.[0];
  if (candidate?.content?.parts) {
    for (const part of candidate.content.parts) {
      if (part.inlineData?.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  }
  throw new Error("No image data returned from AI");
};
