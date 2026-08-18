import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// You can switch between different AI providers
class AIService {
  constructor() {
    this.provider = process.env.AI_PROVIDER || "gemini";
    this.apiKey = process.env.AI_API_KEY;

    if (this.provider === "gemini") {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
    }
  }

  async getCompletion(prompt, options = {}) {
    try {
      const model = this.genAI.getGenerativeModel({ model: "gemini-pro" });
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error("AI Service Error:", error);
      throw new Error("Failed to get AI response");
    }
  }

  async getStructuredCompletion(prompt, schema) {
    const response = await this.getCompletion(prompt);
    try {
      // Try to parse JSON from the response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      // If no JSON, try to parse the entire response
      return JSON.parse(response);
    } catch (error) {
      // Return the raw response if parsing fails
      return { raw: response };
    }
  }
}

export default new AIService();
