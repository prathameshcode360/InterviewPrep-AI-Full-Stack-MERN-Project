import api from "./api";

export const interviewService = {
  async createInterview(data) {
    const response = await api.post("/interviews", data);
    return response.data.data.interview;
  },

  async getInterviews() {
    const response = await api.get("/interviews");
    return response.data.data.interviews;
  },

  async getInterviewById(id) {
    const response = await api.get(`/interviews/${id}`);
    return response.data.data.interview;
  },

  async getStats() {
    const response = await api.get("/interviews/stats");
    return response.data.data;
  },

  async submitAnswer(interviewId, data) {
    const response = await api.put(`/interviews/${interviewId}/answer`, data);
    return response.data.data.interview;
  },

  async completeInterview(interviewId) {
    const response = await api.put(`/interviews/${interviewId}/complete`);
    return response.data.data.interview;
  },
};
