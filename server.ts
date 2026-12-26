import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      school: "UHPS LAKSHMESHWAR",
      app: "Maths Learning Web App (Class 1-7)",
      medium: "Urdu",
      time: new Date().toISOString()
    });
  });

  // Optional AI Math Tutor / Explanation route using Gemini API
  app.post("/api/explain-math", async (req, res) => {
    try {
      const { question, userAns, correctAns, classLevel, topic } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          explanation: `سوال: ${question}\nصحیح جواب: ${correctAns}\nطریقہ: مسئلے کو مرحلہ وار حل کریں۔ عدد کی قدر اور بنیادی اصولوں کو یاد رکھیں۔`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are a friendly, encouraging primary math teacher at "UHPS LAKSHMESHWAR" teaching in simple Urdu language to Class ${classLevel} students.
Topic: ${topic}
Question: ${question}
Correct Answer: ${correctAns}
Student's Answer (if any): ${userAns || 'None'}

Please provide a short, clear, 3-bullet step-by-step solution and explanation in SIMPLE URDU (اردو) for a Class ${classLevel} student.
Use English numerals (1, 2, 3...) for numbers.
Keep tone very encouraging and warm.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });

      res.json({
        explanation: response.text || "مبارک ہو! ریاضی کا یہ سوال حل کرنے کے لیے درج ذیل مراحل پر غور کریں۔"
      });
    } catch (error) {
      console.error("Gemini API error:", error);
      res.status(500).json({
        error: "ایکسپلینیشن حاصل کرنے میں مسئلہ پیش آیا۔",
        explanation: "براہ کرم سوال کی عددی قدروں اور علامتوں (+, -, ×, ÷) پر غور کرکے دوبارہ کوشش کریں۔"
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`UHPS Lakshmeshwar Maths App running on http://localhost:${PORT}`);
  });
}

startServer();
