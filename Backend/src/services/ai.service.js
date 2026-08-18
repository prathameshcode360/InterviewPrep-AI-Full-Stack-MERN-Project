import aiConfig from "../config/ai.js";

class AIService {
  async generateQuestions({
    category,
    difficulty,
    numberOfQuestions = 5,
    role = "Software Engineer",
  }) {
    const prompt = `Generate ${numberOfQuestions} technical interview questions for a ${role} position.
    Category: ${category || "General"}
    Difficulty: ${difficulty || "Medium"}
    
    Each question should include:
    1. The question text
    2. Expected concepts to cover
    3. Difficulty level
    4. A sample answer outline
    
    Format the response as JSON with the following structure:
    {
      "questions": [
        {
          "question": "What is closure in JavaScript?",
          "expectedConcepts": ["Closure definition", "Lexical scoping", "Practical use cases"],
          "difficulty": "Medium",
          "sampleAnswer": "A closure is a function that has access to variables from its outer scope..."
        }
      ]
    }`;

    const response = await aiConfig.getCompletion(prompt);

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return { questions: [] };
    } catch (error) {
      console.error("Error parsing AI response:", error);
      return { questions: [] };
    }
  }

  async evaluateAnswer({ question, answer, expectedConcepts = [] }) {
    const prompt = `Evaluate this interview answer:

Question: ${question}
User's Answer: ${answer}
Expected Concepts: ${expectedConcepts.join(", ") || "Not specified"}

Provide a detailed evaluation in JSON format:
{
  "score": 0-10,
  "evaluation": "Brief evaluation of the answer",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "followUpQuestion": "A relevant follow-up question based on the answer",
  "improvementTip": "How can the user improve their answer?"
}`;

    const response = await aiConfig.getCompletion(prompt);

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return this.getDefaultEvaluation();
    } catch (error) {
      console.error("Error parsing AI evaluation:", error);
      return this.getDefaultEvaluation();
    }
  }

  getDefaultEvaluation() {
    return {
      score: 5,
      evaluation:
        "Your answer shows basic understanding. Consider providing more details and examples.",
      strengths: ["Basic understanding of the concept"],
      weaknesses: ["Lack of depth", "Missing practical examples"],
      followUpQuestion: "Can you provide a real-world example of this concept?",
      improvementTip:
        "Try to structure your answer with examples and practical applications.",
    };
  }

  async generateInterviewReport({ interviewData }) {
    const prompt = `Generate a comprehensive interview report based on the following data:
${JSON.stringify(interviewData, null, 2)}

Provide the report in JSON format:
{
  "overallScore": 0-100,
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "recommendations": ["recommendation1", "recommendation2"],
  "topicsToStudy": ["topic1", "topic2"],
  "overallAssessment": "Detailed assessment of the candidate's performance"
}`;

    const response = await aiConfig.getCompletion(prompt);

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return {
        overallScore: interviewData.overallScore || 50,
        strengths: ["Basic knowledge", "Attempted all questions"],
        weaknesses: [
          "Need more depth in answers",
          "Lack of practical examples",
        ],
        recommendations: [
          "Practice more coding questions",
          "Review core concepts",
        ],
        topicsToStudy: [
          "JavaScript fundamentals",
          "React hooks",
          "System design basics",
        ],
        overallAssessment:
          "Continue practicing to improve your interview skills.",
      };
    } catch (error) {
      console.error("Error parsing AI report:", error);
      return {
        overallScore: interviewData.overallScore || 50,
        strengths: ["Basic knowledge", "Attempted all questions"],
        weaknesses: [
          "Need more depth in answers",
          "Lack of practical examples",
        ],
        recommendations: [
          "Practice more coding questions",
          "Review core concepts",
        ],
        topicsToStudy: [
          "JavaScript fundamentals",
          "React hooks",
          "System design basics",
        ],
        overallAssessment:
          "Continue practicing to improve your interview skills.",
      };
    }
  }

  async getAssistantResponse(query) {
    const prompt = `As an AI interview preparation assistant, help with the following query:
${query}

Provide a helpful, concise, and practical response that addresses the user's question about interview preparation.`;

    return await aiConfig.getCompletion(prompt);
  }
}

export default new AIService();
