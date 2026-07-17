import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Routes
  
  // Smart BOM Converter logic (simplified)
  app.post("/api/bom/extract", async (req, res) => {
    try {
      const { filename, content } = req.body;
      // In a real scenario, we'd use pycatia or parse CATIA XML/CSV here.
      // For this demo, we simulate extraction logic.
      const simulatedBOM = [
        { id: '1', partNumber: 'ADIS-AS-001', description: 'Main Engine Housing', quantity: 1, material: 'Inconel 718', weight: 45.2, category: 'Assembly' },
        { id: '2', partNumber: 'ADIS-PT-102', description: 'Fuel Nozzle', quantity: 16, material: 'Titanium Gr5', weight: 0.3, category: 'Custom' },
        { id: '3', partNumber: 'NAS1149', description: 'Standard Washer', quantity: 128, material: 'Stainless Steel', weight: 0.01, category: 'Standard' },
      ];
      res.json({ status: "success", data: simulatedBOM });
    } catch (error) {
      res.status(500).json({ status: "error", message: "Failed to extract BOM data" });
    }
  });

  // Rule-based Drawing Validator (AI-powered)
  app.post("/api/validation/drawing", async (req, res) => {
    try {
      const { metadata } = req.body;
      
      const prompt = `Act as an Aerospace Drawing Quality Auditor. 
      Analyze the following drawing metadata and identify potential errors against aerospace standards (AS9100, ASME Y14.5).
      
      Drawing Info: ${JSON.stringify(metadata)}
      
      Return a JSON array of errors with: { "id", "type", "severity", "message" }`;

      const result = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const errors = JSON.parse(result.text || "[]");
      res.json({ status: "success", data: errors });
    } catch (error) {
      console.error("AI Validation Error:", error);
      res.status(500).json({ status: "error", message: "AI Validation failed" });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ADIS Server running on http://localhost:${PORT}`);
  });
}

startServer();
