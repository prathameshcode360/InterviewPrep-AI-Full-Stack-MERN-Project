import { useState, useEffect } from "react";
import { questionService } from "../services/question.service";

export const useQuestions = (filters = {}) => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
  });
  const [categories, setCategories] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [topics, setTopics] = useState([]);

  const loadQuestions = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await questionService.getQuestions({
        ...filters,
        ...params,
        page: params.page || pagination.page,
        limit: params.limit || pagination.limit,
      });
      setQuestions(data.questions);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message || "Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  const loadMetadata = async () => {
    try {
      const [categoriesData, difficultiesData, topicsData] = await Promise.all([
        questionService.getCategories(),
        questionService.getDifficulties(),
        questionService.getTopics(),
      ]);
      setCategories(categoriesData);
      setDifficulties(difficultiesData);
      setTopics(topicsData);
    } catch (err) {
      console.error("Failed to load metadata:", err);
    }
  };

  const createQuestion = async (data) => {
    try {
      setLoading(true);
      const question = await questionService.createQuestion(data);
      await loadQuestions();
      return question;
    } catch (err) {
      setError(err.message || "Failed to create question");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
    loadMetadata();
  }, []);

  return {
    questions,
    loading,
    error,
    pagination,
    categories,
    difficulties,
    topics,
    loadQuestions,
    createQuestion,
  };
};
