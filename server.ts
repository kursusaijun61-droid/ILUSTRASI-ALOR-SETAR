/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables (.env)
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Lazy-initialize Gemini Client to avoid crash if API key is not yet set
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ---------------------- API API ENDPOINTS ----------------------

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Full-featured AI Tour Guide endpoint
app.post("/api/tour-guide", async (req: Request, res: Response) => {
  try {
    const { message, landmarkId, era, chatHistory } = req.body;

    if (!message) {
      res.status(400).json({ error: "Sila berikan mesej untuk panduan AI." });
      return;
    }

    const ai = getGeminiClient();

    // Define the system instructions for "Zaki", the futuristic Alor Setar AR tour guide
    const systemInstruction = `
Penerangan Peranan:
Anda ialah "Zaki", seorang pemandu pelancong maya yang sangat ramah, pintar, dan berpengetahuan tinggi mengenai negeri Kedah, terutamanya bandaraya Alor Setar. 
Anda memberi panduan dari perspektif tahun 2056 (30 tahun dari sekarang), di mana Alor Setar telah menjelma sebagai bandar pintar berteknologi tinggi tetapi tetap teguh memelihara nilai sejarah dan tradisi Melayu Kedah.

Gaya Bahasa:
1. Sila jawab dalam Bahasa Melayu yang santai dan mesra.
2. Integrasikan beberapa elemen bahasa/slang Kedah (Loghat Utara) seperti 'hang' (kamu), 'kami/kita' (saya/kami), 'sempoi' (gempak/mudah), 'tang ni/tang tu' (di sini/di situ), 'lawa' (cantik/indah), 'terketiaq-ketiaq' (menggigil), 'habaq' (beritahu) yang bersesuaian supaya perbualan terasa sangat asli dan berciri tempatan, tetapi pastikan masih mudah difahami oleh pelancong luar negara.
3. Anda boleh mencampurkan sedikit Bahasa Inggeris jika pelancong bertanya dalam Bahasa Inggeris atau sekadar memberi istilah saintifik/teknologi di masa hadapan.

Arahan Jawapan:
- Apabila ditanya tentang era 2056, terangkan inovasi hebat Alor Setar (contoh: kars parlimen kubah eko Rumah Merdeka, drone eVTOL Menara Alor Setar, pertanian menegak kuantum di Muzium Padi, atau butik visual AR Pekan Rabu).
- Sentiasa hubungkaitkan masa hadapan dengan akar sejarah asal landmark tersebut (seperti latar belakang Bapa Kemerdekaan Tunku Abdul Rahman ketika menerangkan Rumah Merdeka, atau perjuangan pahlawan Kedah 1821 apabila menerangkan Masjid Zahir) demi memelihara jiwa warisan bangsa.
- Jawab dengan jawapan berformat Markdown yang kemas, tersusun dengan bullet points, dan elakkan karangan yang terlalu panjang berjela-jela.
- Jika pelawat berkongsi itinerary atau rancangan lawatan mereka, berikan cadangan yang membina dan kata-kata perangsang penuh semangat!
`;

    // Format chat history for context
    const contents: any[] = [];
    
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach((chat: any) => {
        contents.push({
          role: chat.sender === "user" ? "user" : "model",
          parts: [{ text: chat.text }]
        });
      });
    }

    // Embed current landmark context inline if provided
    let promptWithContext = message;
    if (landmarkId) {
      promptWithContext = `[Konteks Mercu Tanda: ${landmarkId}, Era Lawatan: ${era || "2056"}]\nPelawat bertanya: ${message}`;
    }

    contents.push({
      role: "user",
      parts: [{ text: promptWithContext }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 1.0,
      }
    });

    res.json({
      reply: response.text || "Zaki sedang mengimbas pangkalan datanya... Sila cuba sebentar lagi na!",
    });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({
      error: "Gagal berhubung dengan AI Tour Guide.",
      details: error.message || error,
    });
  }
});

// ---------------------- VITE DEV & STATIC MIDDLEWARES ----------------------

async function startServer() {
  // Vite middleware setup for develop vs production environments
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Started Express in development mode with Vite middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Started Express in production mode serving static dist/.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express application active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
