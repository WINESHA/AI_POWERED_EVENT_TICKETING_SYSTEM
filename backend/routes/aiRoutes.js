import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const router = express.Router();

router.post('/insights', async (req, res) => {
  try {
    const { title, totalSeats, availableSeats, price, date } = req.body;
    
    const prompt = `You are an expert AI event manager. I am hosting an event called "${title}" on ${date}. 
    The ticket price is $${price}. Out of ${totalSeats} total seats, there are ${availableSeats} seats left. 
    Give me a short, 2-sentence strategic advice on how to price or market the remaining tickets to maximize revenue. 
    Keep it professional, data-driven, and highly actionable.`;

    const apiKey = process.env.GEMINI_API_KEY;
    
    // 🚀 Switched to gemini-3.1-flash-lite to bypass the high-demand capacity constraints on 3.5
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });

    const data = await response.json();
    
    console.log("RAW GOOGLE RESPONSE:", JSON.stringify(data, null, 2));

    if (!response.ok) {
      return res.json({ 
        insight: `Google API Error: ${data.error?.message || 'Unknown error'}`,
        strategy: `Google API Error: ${data.error?.message || 'Unknown error'}`
      });
    }

    if (data.error) {
      return res.json({
        insight: `Google Internal Error: ${data.error.message}`,
        strategy: `Google Internal Error: ${data.error.message}`
      });
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      return res.json({ 
        insight: "AI generated an empty response or the format changed.",
        strategy: "AI generated an empty response or the format changed."
      });
    }

    res.json({ 
      insight: text,
      strategy: text,
      recommendation: text,
      text: text,
      message: text,
      data: text
    });

  } catch (error) {
    console.error("Server Error:", error);
    res.json({ 
      insight: `Backend error: ${error.message}`,
      strategy: `Backend error: ${error.message}`
    });
  }
});

export default router;