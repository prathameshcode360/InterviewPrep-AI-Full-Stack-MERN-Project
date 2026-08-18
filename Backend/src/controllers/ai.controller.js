import aiService from "../config/ai.js";
import { AppError } from "../middleware/error.middleware.js";
import Question from "../models/Question.js";

export const getAIResponse = async (req, res, next) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      throw new AppError("Prompt is required", 400);
    }

    const response = await aiService.getCompletion(prompt);

    res.json({
      success: true,
      data: { response },
    });
  } catch (error) {
    next(error);
  }
};

export const generateQuestions = async (req, res, next) => {
  try {
    const { category, difficulty, numberOfQuestions = 5, role } = req.body;

    const prompt = `Generate ${numberOfQuestions} technical interview questions for a ${role || "Software Engineer"} position.
    Category: ${category || "General"}
    Difficulty: ${difficulty || "Medium"}
    
    Each question should include:
    1. The question
    2. Expected concepts to cover
    3. Difficulty level
    
    Format the response as JSON with the following structure:
    {
      "questions": [
        {
          "question": "What is closure in JavaScript?",
          "expectedConcepts": ["Closure definition", "Lexical scoping", "Practical use cases"],
          "difficulty": "Medium"
        }
      ]
    }`;

    const response = await aiService.getCompletion(prompt);

    // Try to parse JSON from response
    let questionsData;
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        questionsData = JSON.parse(jsonMatch[0]);
      } else {
        questionsData = { questions: [] };
      }
    } catch (error) {
      questionsData = { questions: [] };
    }

    res.json({
      success: true,
      data: questionsData,
    });
  } catch (error) {
    next(error);
  }
};

export const evaluateAnswer = async (req, res, next) => {
  try {
    const { question, answer, expectedConcepts } = req.body;

    const prompt = `Evaluate this interview answer:

Question: ${question}
User's Answer: ${answer}
Expected Concepts: ${expectedConcepts ? expectedConcepts.join(", ") : "Not specified"}

Provide a detailed evaluation in JSON format:
{
  "score": 0-10,
  "evaluation": "Brief evaluation of the answer",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "followUpQuestion": "A relevant follow-up question based on the answer",
  "improvementTip": "How can the user improve their answer?"
}`;

    const response = await aiService.getCompletion(prompt);

    let evaluationData;
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        evaluationData = JSON.parse(jsonMatch[0]);
      } else {
        evaluationData = {
          score: 5,
          evaluation: response.substring(0, 200),
          strengths: [],
          weaknesses: [],
          followUpQuestion: "Can you provide more details about your approach?",
          improvementTip: "Try to structure your answer more clearly.",
        };
      }
    } catch (error) {
      evaluationData = {
        score: 5,
        evaluation: response.substring(0, 200),
        strengths: [],
        weaknesses: [],
        followUpQuestion: "Can you provide more details about your approach?",
        improvementTip: "Try to structure your answer more clearly.",
      };
    }

    res.json({
      success: true,
      data: evaluationData,
    });
  } catch (error) {
    next(error);
  }
};

export const generateInterviewReport = async (req, res, next) => {
  try {
    const { interviewData } = req.body;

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

    const response = await aiService.getCompletion(prompt);

    let reportData;
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        reportData = JSON.parse(jsonMatch[0]);
      } else {
        reportData = {
          overallScore: interviewData.overallScore || 50,
          strengths: [],
          weaknesses: [],
          recommendations: ["Practice more questions", "Review core concepts"],
          topicsToStudy: [],
          overallAssessment:
            "Continue practicing to improve your interview skills.",
        };
      }
    } catch (error) {
      reportData = {
        overallScore: interviewData.overallScore || 50,
        strengths: [],
        weaknesses: [],
        recommendations: ["Practice more questions", "Review core concepts"],
        topicsToStudy: [],
        overallAssessment:
          "Continue practicing to improve your interview skills.",
      };
    }

    res.json({
      success: true,
      data: reportData,
    });
  } catch (error) {
    next(error);
  }
};

export const getAIAssistant = async (req, res, next) => {
  try {
    const { query } = req.body;

    if (!query) {
      throw new AppError("Query is required", 400);
    }

    const prompt = `As an AI interview preparation assistant, help with the following query:
${query}

Provide a helpful, concise response that addresses the user's question about interview preparation.`;

    const response = await aiService.getCompletion(prompt);

    res.json({
      success: true,
      data: { response },
    });
  } catch (error) {
    next(error);
  }
};
