import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listMyModels() {
  console.log("Checking Google's servers for your allowed models...");
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();
    
    console.log("\n✅ SUCCESS! You have access to these models:");
    data.models.forEach(model => {
      // We only care about models that can generate text (generateContent)
      if (model.supportedGenerationMethods.includes("generateContent")) {
        console.log(`-> ${model.name.replace('models/', '')}`);
      }
    });
  } catch (error) {
    console.error("Failed to fetch models:", error);
  }
}

listMyModels();