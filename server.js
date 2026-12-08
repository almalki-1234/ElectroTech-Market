const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    message: "ElectroTech Market server is running!"
  });
});

app.post("/api/suggest", async (req, res) => {
  const idea = req.body.idea;

  if (!idea || typeof idea !== "string") {
    return res.status(400).json({
      error: "اكتب فكرة مشروعك أولاً"
    });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: "مفتاح Gemini غير موجود"
    });
  }

  try {
    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });
const response = await ai.models.generateContent({
  model: "gemini-3.8-flash",
  contents: "أنت مساعد ذكي في منصة ElectroTech Market.\n" +
    "ساعد المستخدم في تحديد المكونات الإلكترونية المناسبة لمشروعه:\n" +
    idea +
    "\nاشرح المكونات المقترحة باللغة العربية ووضح وظيفة كل مكون."
});
res.json({
  answer: response.text
});
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "حدث خطأ أثناء الاتصال بالمساعد الذكي"
    });
  }
});

app.listen(PORT, () => {
 console.log("ElectroTech Market is running on http://localhost:" + PORT);
});