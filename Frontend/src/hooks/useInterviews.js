import { useState, useEffect } from "react";
import { interviewService } from "../services/interview.service";

export const useInterviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadInterviews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await interviewService.getInterviews();
      setInterviews(data);
    } catch (err) {
      setError(err.message || "Failed to load interviews");
    } finally {
      setLoading(false);
    }
  };

  const createInterview = async (config) => {
    try {
      setLoading(true);
      const interview = await interviewService.createInterview(config);
      await loadInterviews();
      return interview;
    } catch (err) {
      setError(err.message || "Failed to create interview");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async (interviewId, data) => {
    try {
      const updated = await interviewService.submitAnswer(interviewId, data);
      await loadInterviews();
      return updated;
    } catch (err) {
      setError(err.message || "Failed to submit answer");
      throw err;
    }
  };

  const completeInterview = async (interviewId) => {
    try {
      const completed = await interviewService.completeInterview(interviewId);
      await loadInterviews();
      return completed;
    } catch (err) {
      setError(err.message || "Failed to complete interview");
      throw err;
    }
  };

  useEffect(() => {
    loadInterviews();
  }, []);

  return {
    interviews,
    loading,
    error,
    loadInterviews,
    createInterview,
    submitAnswer,
    completeInterview,
  };
};
