import { CATEGORIES_LIST } from "../constants/questionCategories.js";
import { DIFFICULTY_LIST } from "../constants/difficultyLevels.js";

const TARGET_ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "React Developer",
  "Node.js Developer",
  "Software Engineer",
];

export const validateInterviewCreation = (data) => {
  const errors = {};

  if (!data.targetRole || !TARGET_ROLES.includes(data.targetRole)) {
    errors.targetRole = "Please select a valid target role";
  }

  if (!data.category || !CATEGORIES_LIST.includes(data.category)) {
    errors.category = "Please select a valid category";
  }

  if (!data.difficulty || !DIFFICULTY_LIST.includes(data.difficulty)) {
    errors.difficulty = "Please select a valid difficulty level";
  }

  if (
    data.numberOfQuestions &&
    (data.numberOfQuestions < 1 || data.numberOfQuestions > 20)
  ) {
    errors.numberOfQuestions = "Number of questions must be between 1 and 20";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateAnswerSubmission = (data) => {
  const errors = {};

  if (data.questionIndex === undefined || data.questionIndex === null) {
    errors.questionIndex = "Question index is required";
  }

  if (typeof data.questionIndex !== "number" || data.questionIndex < 0) {
    errors.questionIndex = "Question index must be a positive number";
  }

  if (!data.answer || data.answer.trim().length === 0) {
    errors.answer = "Answer is required";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
