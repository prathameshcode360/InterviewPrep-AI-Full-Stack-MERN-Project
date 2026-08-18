import { CATEGORIES_LIST } from "../constants/questionCategories.js";
import { DIFFICULTY_LIST } from "../constants/difficultyLevels.js";

export const validateQuestion = (data) => {
  const errors = {};

  if (!data.question || data.question.trim().length < 10) {
    errors.question = "Question must be at least 10 characters";
  }

  if (!data.category || !CATEGORIES_LIST.includes(data.category)) {
    errors.category = "Please select a valid category";
  }

  if (!data.topic || data.topic.trim().length < 2) {
    errors.topic = "Topic is required";
  }

  if (!data.difficulty || !DIFFICULTY_LIST.includes(data.difficulty)) {
    errors.difficulty = "Please select a valid difficulty level";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateQuestionFilters = (query) => {
  const errors = {};

  if (query.page && isNaN(parseInt(query.page))) {
    errors.page = "Page must be a number";
  }

  if (query.limit && isNaN(parseInt(query.limit))) {
    errors.limit = "Limit must be a number";
  }

  if (query.category && !CATEGORIES_LIST.includes(query.category)) {
    errors.category = "Invalid category";
  }

  if (query.difficulty && !DIFFICULTY_LIST.includes(query.difficulty)) {
    errors.difficulty = "Invalid difficulty";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
