import api from "./api";

export const progressService = {
  async getProgress() {
    const response = await api.get("/progress");
    return response.data.data.progress;
  },

  async getWeakTopics() {
    const response = await api.get("/progress/weak-topics");
    return response.data.data.weakTopics;
  },

  async getCategoryPerformance() {
    const response = await api.get("/progress/category-performance");
    return response.data.data.categoryPerformance;
  },
};
