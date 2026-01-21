
import { GoogleGenAI } from "@google/genai";
import { Tool, Loan, History } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getInventoryInsights = async (tools: Tool[], loans: Loan[], history: History[]) => {
  try {
    const prompt = `
      Sebagai ahli manajemen aset industri, berikan ringkasan singkat (maksimal 3 poin) tentang status inventaris alat ukur berikut dalam Bahasa Indonesia yang profesional.
      
      Data Inventaris:
      - Total Alat: ${tools.length}
      - Tersedia: ${tools.filter(t => t.status === 'Tersedia').length}
      - Dipinjam: ${loans.length}
      - Rusak: ${tools.filter(t => t.status === 'Rusak').length}
      
      Data Riwayat:
      - Pengembalian Terakhir: ${history.length} transaksi.
      
      Berikan saran praktis untuk meningkatkan efisiensi atau pemeliharaan. Format jawaban dalam poin-poin singkat.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Gagal mendapatkan wawasan AI.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Layanan AI saat ini tidak tersedia.";
  }
};
