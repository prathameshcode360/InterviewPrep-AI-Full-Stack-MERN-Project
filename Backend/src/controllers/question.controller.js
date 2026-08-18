import Question from "../models/Question.js";
import { AppError } from "../middleware/error.middleware.js";
import { CATEGORIES_LIST } from "../constants/questionCategories.js";
import { DIFFICULTY_LIST } from "../constants/difficultyLevels.js";

export const getQuestions = async (req, res, next) => {
  try {
    const {
      category,
      difficulty,
      topic,
      search,
      page = 1,
      limit = 20,
    } = req.query;

    const filter = {};
    if (category && CATEGORIES_LIST.includes(category))
      filter.category = category;
    if (difficulty && DIFFICULTY_LIST.includes(difficulty))
      filter.difficulty = difficulty;
    if (topic) filter.topic = topic;
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [questions, total] = await Promise.all([
      Question.find(filter)
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Question.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        questions,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getQuestionById = async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      throw new AppError("Question not found", 404);
    }

    res.json({
      success: true,
      data: { question },
    });
  } catch (error) {
    next(error);
  }
};

export const createQuestion = async (req, res, next) => {
  try {
    const {
      question,
      category,
      topic,
      difficulty,
      expectedConcepts,
      tags,
      sampleAnswer,
    } = req.body;

    const newQuestion = await Question.create({
      question,
      category,
      topic,
      difficulty,
      expectedConcepts: expectedConcepts || [],
      tags: tags || [],
      sampleAnswer: sampleAnswer || "",
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: { question: newQuestion },
    });
  } catch (error) {
    next(error);
  }
};

export const getTopics = async (req, res) => {
  const topics = await Question.distinct("topic");
  res.json({
    success: true,
    data: { topics },
  });
};

export const getCategories = async (req, res) => {
  res.json({
    success: true,
    data: { categories: CATEGORIES_LIST },
  });
};

export const getDifficulties = async (req, res) => {
  res.json({
    success: true,
    data: { difficulties: DIFFICULTY_LIST },
  });
};
