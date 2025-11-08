// Lab 9 - Student Feedback AI Sorter
// ----------------------------------
// Sources Used:
// - Lab 9 class example (AI feedback sorter demo)
// - ChatGPT for clarifying server structure and API call setup
// - Gemini documentation for model call
//
// Description:
// This Express server takes feedback text from the user,
// sends it to the Gemini API, and returns categorized AI results.

import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static("public"));

// POST route for AI message sorting
app.post("/analyze", async (req, res) => {
  const userFeedback = req.body.feedback;

  // Build AI prompt
  const prompt = `
  You are an assistant that sorts student feedback into three categories:
  - Positive
  - Negative
  - Neutral

  Analyze this feedback and respond in JSON like:
  { "category": "Positive", "reason": "because..." }

  Feedback: "${userFeedback}"
  `;

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + process.env.API_KEY, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    const data = await response.json();

    // Extract model reply safely
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No result";
    res.json({ result: aiText });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Something went wrong with the AI request." });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
