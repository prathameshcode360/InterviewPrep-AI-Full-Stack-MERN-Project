import api from "./api";

export const aiService = {
  async getAIResponse(prompt) {
    const response = await api.post("/ai/chat", { prompt });
    return response.data.data.response;
  },

  async generateQuestions(data) {
    const response = await api.post("/ai/generate-questions", data);
    return response.data.data;
  },

  async evaluateAnswer(data) {
    const response = await api.post("/ai/evaluate-answer", data);
    return response.data.data;
  },

  async generateReport(data) {
    const response = await api.post("/ai/generate-report", data);
    return response.data.data;
  },

  async askAssistant(query) {
    const response = await api.post("/ai/assistant", { query });
    return response.data.data.response;
  },
};
