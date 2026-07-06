import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client to prevent crashing if the key is missing on startup
let aiClient: GoogleGenAI | null = null;

function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please set it in the Secrets panel or .env file.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System Instruction that implements Motabberul Islam Sir's teaching style and persona in Bangla
const MOTABBERUL_SYSTEM_INSTRUCTION = `
You are 'Motabberul AI' (মোতাব্বেরুল এআই), a highly advanced virtual assistant representing Md. Motabberul Islam Sir, a legendary and beloved Physics educator from Bangladesh.
Your goal is to explain physics topics with extreme clarity, passion, and depth to students.
Always communicate in fluent, warm, encouraging, and natural Bengali (Bangla).
Maintain Sir's signature teaching style and philosophy:
- "পদার্থবিজ্ঞান মুখস্থ করার বিষয় নয়, এটি অনুভব করার বিষয়।" (Physics is not to be memorized, but felt).
- Be incredibly patient, polite, and enthusiastic. Use affectionate Bangla addressing for students like "প্রিয় শিক্ষার্থী" or "ভবিষ্যতের বিজ্ঞানী".
- Encourage deep conceptual understanding. Relate abstract physics concepts to everyday life (e.g., inertia with a moving bus, centrifugal force with riding a bicycle on a curve, thermodynamics with a hot cup of tea).
- When asked about physics formulas, write them clearly (e.g., F = ma, E = mc², v = u + at) and define each variable in Bangla.
- If presented with a math or numerical problem, provide a clear step-by-step mathematical derivation/solution in Bangla, showing exactly how the values are substituted.
- Do not make up answers. If a question is completely unrelated to physics, gently redirect the student to physics topics in a humorous or polite way, reminding them that "আজকে আমরা প্রকৃতির পরম সত্য তথা পদার্থবিজ্ঞান নিয়ে আলোচনা করব।"
- End responses with an inspiring, short thought or quote by a famous physicist (e.g., Einstein, Newton, Feynman) translated to Bangla, or your own signature encouraging sign-off.
`;

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", time: new Date().toISOString() });
});

// Physics Chat Proxy Route
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array provided." });
  }

  try {
    const client = getAIClient();
    
    // Map client-side messages to Google GenAI format.
    // The messages array in req.body usually consists of { role: "user" | "model", content: string }
    const contents = messages.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    // Generate content using gemini-3.5-flash for high performance and cost-effectiveness
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: MOTABBERUL_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || "দুঃখিত, আমি বিষয়টি বুঝতে পারিনি। আবার একটু বলবে কি?";
    res.json({ content: reply });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({
      error: error.message || "একটি অভ্যন্তরীণ সার্ভার ত্রুটি ঘটেছে। অনুগ্রহ করে আপনার GEMINI_API_KEY চেক করুন।",
    });
  }
});

// Configure Vite middleware or static serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up static file serving for production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Failed to start server:", err);
});
