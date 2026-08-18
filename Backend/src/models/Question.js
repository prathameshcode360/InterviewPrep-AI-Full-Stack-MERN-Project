import mongoose from "mongoose";
import { DIFFICULTY_LIST } from "../constants/difficultyLevels.js";
import { CATEGORIES_LIST, TOPICS } from "../constants/questionCategories.js";

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: CATEGORIES_LIST,
      required: true,
    },
    topic: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: DIFFICULTY_LIST,
      required: true,
    },
    expectedConcepts: {
      type: [String],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
    sampleAnswer: {
      type: String,
      default: "",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

questionSchema.index({ question: "text", tags: "text" });

const Question = mongoose.model("Question", questionSchema);
export default Question;
