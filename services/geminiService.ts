import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing from environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateKidsStory = async (topic: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Mohon konfigurasi API Key terlebih dahulu.";

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Buatkan cerita pendek yang seru dan mendidik untuk anak SD/TK tentang "${topic}".
      Selipkan nilai-nilai moral Islami atau akhlak mulia di dalamnya.
      Panjang cerita maksimal 150 kata. Gunakan bahasa Indonesia yang mudah dipahami anak-anak dan tambahkan emoji.`,
    });
    return response.text || "Maaf, belum bisa membuat cerita saat ini.";
  } catch (error) {
    console.error("Error generating story:", error);
    return "Oops! Ada kesalahan saat membuat cerita.";
  }
};

export const generateFunFact = async (): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Mohon konfigurasi API Key.";

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Berikan satu fakta sains unik tentang hewan atau alam semesta yang menunjukkan kebesaran ciptaan Allah. Gunakan Bahasa Indonesia yang seru untuk anak-anak.",
    });
    return response.text || "Tahukah kamu? Belajar itu ibadah lho!";
  } catch (error) {
    console.error("Error generating fact:", error);
    return "Masya Allah, kamu hebat sekali belajarnya!";
  }
};