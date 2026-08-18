import Interview from "../models/Interview.js";
import Question from "../models/Question.js";
import Progress from "../models/Progress.js";
import { calculateOverallScore } from "../utils/calculateScore.js";
import aiService from "./ai.service.js";

class InterviewService {
  async createInterview(
    userId,
    { targetRole, category, difficulty, type, numberOfQuestions = 10 },
  ) {
    // Get random questions based on category and difficulty
    const questions = await Question.aggregate([
      { $match: { category, difficulty } },
      { $sample: { size: numberOfQuestions } },
    ]);

    if (questions.length === 0) {
      // If no questions found, generate using AI
      const generatedQuestions = await aiService.generateQuestions({
        category,
        difficulty,
        numberOfQuestions,
        role: targetRole,
      });

      // Create question objects
      const questionObjects = generatedQuestions.questions.map((q) => ({
        question: q.question,
        category,
        topic: q.topic || "General",
        difficulty: q.difficulty || difficulty,
        expectedConcepts: q.expectedConcepts || [],
        sampleAnswer: q.sampleAnswer || "",
        isAIGenerated: true,
      }));

      // Save generated questions to database
      const savedQuestions = await Question.insertMany(questionObjects);

      const interview = await Interview.create({
        user: userId,
        type: type || "AI Interview",
        targetRole,
        category,
        difficulty,
        questions: savedQuestions.map((q) => ({
          question: q._id,
          userAnswer: "",
          aiFeedback: {
            score: 0,
            evaluation: "",
            strengths: [],
            weaknesses: [],
            followUpQuestion: "",
          },
        })),
        totalQuestions: savedQuestions.length,
      });

      await interview.populate("questions.question");
      return interview;
    }

    const interview = await Interview.create({
      user: userId,
      type: type || "AI Interview",
      targetRole,
      category,
      difficulty,
      questions: questions.map((q) => ({
        question: q._id,
        userAnswer: "",
        aiFeedback: {
          score: 0,
          evaluation: "",
          strengths: [],
          weaknesses: [],
          followUpQuestion: "",
        },
      })),
      totalQuestions: questions.length,
    });

    await interview.populate("questions.question");
    return interview;
  }

  async submitAnswer(interviewId, userId, { questionIndex, answer }) {
    const interview = await Interview.findOne({
      _id: interviewId,
      user: userId,
    });

    if (!interview) {
      throw new Error("Interview not found");
    }

    if (interview.status === "Completed") {
      throw new Error("Interview already completed");
    }

    if (questionIndex >= interview.questions.length) {
      throw new Error("Invalid question index");
    }

    const questionObj = interview.questions[questionIndex];
    const question = await Question.findById(questionObj.question);

    // Update answer
    questionObj.userAnswer = answer;
    questionObj.answeredAt = new Date();
    interview.answeredQuestions += 1;

    // Get AI evaluation
    const evaluation = await aiService.evaluateAnswer({
      question: question.question,
      answer: answer,
      expectedConcepts: question.expectedConcepts || [],
    });

    questionObj.aiFeedback = {
      score: evaluation.score || 5,
      evaluation: evaluation.evaluation || "",
      strengths: evaluation.strengths || [],
      weaknesses: evaluation.weaknesses || [],
      followUpQuestion: evaluation.followUpQuestion || "",
    };

    await interview.save();
    await interview.populate("questions.question");

    return {
      interview,
      evaluation: questionObj.aiFeedback,
    };
  }

  async completeInterview(interviewId, userId) {
    const interview = await Interview.findOne({
      _id: interviewId,
      user: userId,
    }).populate("questions.question");

    if (!interview) {
      throw new Error("Interview not found");
    }

    if (interview.status === "Completed") {
      throw new Error("Interview already completed");
    }

    // Calculate overall score
    const overallScore = calculateOverallScore(interview.questions);
    interview.overallScore = overallScore;
    interview.status = "Completed";
    interview.completedAt = new Date();

    // Calculate duration
    if (interview.startedAt) {
      interview.duration = Math.floor(
        (new Date() - new Date(interview.startedAt)) / 1000,
      );
    }

    // Generate AI report
    const reportData = {
      overallScore,
      questions: interview.questions.map((q) => ({
        question: q.question.question,
        answer: q.userAnswer,
        score: q.aiFeedback.score,
        evaluation: q.aiFeedback.evaluation,
      })),
    };

    const report = await aiService.generateInterviewReport({
      interviewData: reportData,
    });

    interview.strengths = report.strengths || [];
    interview.weaknesses = report.weaknesses || [];
    interview.recommendations = report.recommendations || [];
    interview.report = {
      overallAssessment: report.overallAssessment || "",
      topicsToStudy: report.topicsToStudy || [],
    };

    await interview.save();

    // Update progress
    await this.updateProgress(userId);

    return interview;
  }

  async updateProgress(userId) {
    try {
      const interviews = await Interview.find({
        user: userId,
        status: "Completed",
      });

      if (interviews.length === 0) return;

      const totalScore = interviews.reduce((sum, i) => sum + i.overallScore, 0);
      const avgScore = Math.round(totalScore / interviews.length);
      const bestScore = Math.max(...interviews.map((i) => i.overallScore));

      let progress = await Progress.findOne({ user: userId });

      if (!progress) {
        progress = new Progress({ user: userId });
      }

      progress.totalInterviews = interviews.length;
      progress.averageScore = avgScore;
      progress.bestScore = bestScore;
      progress.questionsPracticed = interviews.reduce(
        (sum, i) => sum + i.answeredQuestions,
        0,
      );

      // Calculate category performance
      const categoryMap = new Map();
      interviews.forEach((i) => {
        if (!categoryMap.has(i.category)) {
          categoryMap.set(i.category, { total: 0, count: 0 });
        }
        const data = categoryMap.get(i.category);
        data.total += i.overallScore;
        data.count += 1;
      });

      const categoryPerformance = {};
      categoryMap.forEach((value, key) => {
        categoryPerformance[key] = Math.round(value.total / value.count);
      });
      progress.categoryPerformance = categoryPerformance;

      // Calculate weak and strong topics
      const topicPerformance = {};
      interviews.forEach((i) => {
        i.questions.forEach((q) => {
          const topic = q.question?.topic || "General";
          if (!topicPerformance[topic]) {
            topicPerformance[topic] = { total: 0, count: 0 };
          }
          topicPerformance[topic].total += q.aiFeedback?.score || 0;
          topicPerformance[topic].count += 1;
        });
      });

      const weakTopics = [];
      const strongTopics = [];
      Object.entries(topicPerformance).forEach(([topic, data]) => {
        const avg = Math.round((data.total / data.count) * 10);
        if (avg < 60) weakTopics.push(topic);
        if (avg >= 80) strongTopics.push(topic);
      });

      progress.weakTopics = weakTopics.slice(0, 5);
      progress.strongTopics = strongTopics.slice(0, 5);
      progress.lastUpdated = new Date();

      await progress.save();
    } catch (error) {
      console.error("Error updating progress:", error);
    }
  }

  async getInterviewStats(userId) {
    const interviews = await Interview.find({
      user: userId,
      status: "Completed",
    });

    const totalInterviews = interviews.length;
    if (totalInterviews === 0) {
      return {
        totalInterviews: 0,
        averageScore: 0,
        bestScore: 0,
        totalQuestions: 0,
        recentInterviews: [],
      };
    }

    const scores = interviews.map((i) => i.overallScore);
    const avgScore = Math.round(
      scores.reduce((a, b) => a + b, 0) / scores.length,
    );
    const bestScore = Math.max(...scores);
    const totalQuestions = interviews.reduce(
      (sum, i) => sum + i.answeredQuestions,
      0,
    );

    const recentInterviews = interviews
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map((i) => ({
        _id: i._id,
        category: i.category,
        difficulty: i.difficulty,
        overallScore: i.overallScore,
        answeredQuestions: i.answeredQuestions,
        createdAt: i.createdAt,
        status: i.status,
      }));

    return {
      totalInterviews,
      averageScore: avgScore,
      bestScore,
      totalQuestions,
      recentInterviews,
    };
  }
}

export default new InterviewService();
