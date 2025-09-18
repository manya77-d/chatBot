import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const port = 5000;

app.use(cors({ origin: "*" }));
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

// Route to handle chat requests
app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages || [];
    const lastMessage = messages[messages.length - 1]?.content || "Hello";

    // ✅ Correct: get model first, then use generateContent()
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(lastMessage);

    // ✅ Extract text safely
    const text = result?.response?.text?.() || "Sorry, I couldn't generate a reply.";

    res.json({
      role: "assistant",
      content: text,
    });
  } catch (err) {
    console.error("AI Error:", err);
    res.status(500).json({
      role: "assistant",
      content: "Error: failed to get reply from AI.",
    });
  }
});

app.listen(port, () => console.log(`✅ Server running on port ${port}`));
