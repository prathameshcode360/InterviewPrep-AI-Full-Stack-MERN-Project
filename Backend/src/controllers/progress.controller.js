import Progress from "../models/Progress.js";
import Interview from "../models/Interview.js";
import { AppError } from "../middleware/error.middleware.js";
import { getCategoryPerformance } from "../utils/calculateScore.js";

export const getProgress = async (req, res, next) => {
  try {
    let progress = await Progress.findOne({ user: req.user._id });

    if (!progress) {
      // Calculate progress from interviews
      const interviews = await Interview.find({
        user: req.user._id,
        status: "Completed",
      });

      if (interviews.length === 0) {
        return res.json({
          success: true,
          data: {
            progress: {
              questionsPracticed: 0,
              totalInterviews: 0,
              averageScore: 0,
              bestScore: 0,
              categoryPerformance: {},
              weakTopics: [],
              strongTopics: [],
            },
          },
        });
      }

      const totalScore = interviews.reduce((sum, i) => sum + i.overallScore, 0);
      const avgScore = Math.round(totalScore / interviews.length);
      const bestScore = Math.max(...interviews.map((i) => i.overallScore));

      // Create progress record
      progress = await Progress.create({
        user: req.user._id,
        totalInterviews: interviews.length,
        averageScore: avgScore,
        bestScore: bestScore,
        questionsPracticed: interviews.reduce(
          (sum, i) => sum + i.answeredQuestions,
          0,
        ),
        categoryPerformance: getCategoryPerformance(interviews),
      });
    }

    res.json({
      success: true,
      data: { progress },
    });
  } catch (error) {
    next(error);
  }
};

export const getWeakTopics = async (req, res, next) => {
  try {
    const progress = await Progress.findOne({ user: req.user._id });

    if (!progress) {
      return res.json({
        success: true,
        data: { weakTopics: [] },
      });
    }

    // Get topics with low performance
    const categoryPerformance = progress.categoryPerformance || {};
    const weakTopics = Object.entries(categoryPerformance)
      .filter(([_, score]) => score < 60)
      .map(([topic]) => topic)
      .slice(0, 5);

    res.json({
      success: true,
      data: { weakTopics },
    });
  } catch (error) {
    next(error);
  }
};

export const getCategoryPerformance = async (req, res, next) => {
  try {
    const progress = await Progress.findOne({ user: req.user._id });

    if (!progress) {
      return res.json({
        success: true,
        data: { categoryPerformance: {} },
      });
    }

    res.json({
      success: true,
      data: { categoryPerformance: progress.categoryPerformance || {} },
    });
  } catch (error) {
    next(error);
  }
};
