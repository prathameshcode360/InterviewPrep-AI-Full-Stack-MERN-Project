import mongoose from "mongoose";
import { DIFFICULTY_LIST } from "../constants/difficultyLevels.js";
import { CATEGORIES_LIST } from "../constants/questionCategories.js";
import { INTERVIEW_TYPES } from "../constants/interviewStatus.js";

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: Object.values(INTERVIEW_TYPES),
      default: INTERVIEW_TYPES.AI,
    },
    targetRole: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: CATEGORIES_LIST,
      required: true,
    },
    difficulty: {
      type: String,
      enum: DIFFICULTY_LIST,
      required: true,
    },
    questions: [
      {
        question: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Question",
        },
        userAnswer: {
          type: String,
          default: "",
        },
        aiFeedback: {
          score: {
            type: Number,
            min: 0,
            max: 10,
            default: 0,
          },
          evaluation: String,
          strengths: [String],
          weaknesses: [String],
          followUpQuestion: String,
        },
        answeredAt: Date,
      },
    ],
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      default: 0,
    },
    answeredQuestions: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number, // in seconds
      default: 0,
    },
    strengths: [String],
    weaknesses: [String],
    recommendations: [String],
    status: {
      type: String,
      enum: ["In Progress", "Completed"],
      default: "In Progress",
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: Date,
    report: {
      overallAssessment: String,
      topicsToStudy: [String],
    },
  },
  {
    timestamps: true,
  },
);

const Interview = mongoose.model("Interview", interviewSchema);
export default Interview;
