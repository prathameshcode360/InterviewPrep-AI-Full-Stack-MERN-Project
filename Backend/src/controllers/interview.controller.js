import Interview from "../models/Interview.js";
import Question from "../models/Question.js";
import Progress from "../models/Progress.js";
import { calculateOverallScore } from "../utils/calculateScore.js";
import { AppError } from "../middleware/error.middleware.js";
import { INTERVIEW_TYPES } from "../constants/interviewStatus.js";

export const createInterview = async (req, res, next) => {
  try {
    const { targetRole, category, difficulty, type } = req.body;

    // Get random questions based on category and difficulty
    const questions = await Question.aggregate([
      { $match: { category, difficulty } },
      { $sample: { size: 10 } },
    ]);

    if (questions.length === 0) {
      throw new AppError("No questions found for the selected criteria", 404);
    }

    const interview = await Interview.create({
      user: req.user._id,
      type: type || INTERVIEW_TYPES.AI,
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

    // Populate questions
    await interview.populate("questions.question");

    res.status(201).json({
      success: true,
      message: "Interview created successfully",
      data: { interview },
    });
  } catch (error) {
    next(error);
  }
};

export const getInterviews = async (req, res, next) => {
  try {
    const interviews = await Interview.find({ user: req.user._id })
      .populate("questions.question")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { interviews },
    });
  } catch (error) {
    next(error);
  }
};

export const getInterviewById = async (req, res, next) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("questions.question");

    if (!interview) {
      throw new AppError("Interview not found", 404);
    }

    res.json({
      success: true,
      data: { interview },
    });
  } catch (error) {
    next(error);
  }
};

export const submitAnswer = async (req, res, next) => {
  try {
    const { questionIndex, answer } = req.body;

    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!interview) {
      throw new AppError("Interview not found", 404);
    }

    if (interview.status === "Completed") {
      throw new AppError("Interview already completed", 400);
    }

    if (questionIndex >= interview.questions.length) {
      throw new AppError("Invalid question index", 400);
    }

    // Update answer
    interview.questions[questionIndex].userAnswer = answer;
    interview.questions[questionIndex].answeredAt = new Date();
    interview.answeredQuestions += 1;

    await interview.save();

    res.json({
      success: true,
      message: "Answer submitted successfully",
      data: { interview },
    });
  } catch (error) {
    next(error);
  }
};

export const completeInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("questions.question");

    if (!interview) {
      throw new AppError("Interview not found", 404);
    }

    if (interview.status === "Completed") {
      throw new AppError("Interview already completed", 400);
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

    await interview.save();

    // Update progress
    await updateProgress(req.user._id);

    res.json({
      success: true,
      message: "Interview completed successfully",
      data: { interview },
    });
  } catch (error) {
    next(error);
  }
};

const updateProgress = async (userId) => {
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

    await progress.save();
  } catch (error) {
    console.error("Error updating progress:", error);
  }
};

export const getInterviewStats = async (req, res, next) => {
  try {
    const interviews = await Interview.find({
      user: req.user._id,
      status: "Completed",
    });

    const totalInterviews = interviews.length;
    if (totalInterviews === 0) {
      return res.json({
        success: true,
        data: {
          totalInterviews: 0,
          averageScore: 0,
          bestScore: 0,
          totalQuestions: 0,
          recentInterviews: [],
        },
      });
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
      .slice(0, 5);

    res.json({
      success: true,
      data: {
        totalInterviews,
        averageScore: avgScore,
        bestScore,
        totalQuestions,
        recentInterviews,
      },
    });
  } catch (error) {
    next(error);
  }
};
