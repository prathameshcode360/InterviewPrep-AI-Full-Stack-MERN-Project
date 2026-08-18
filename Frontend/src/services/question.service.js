import api from "./api";

export const questionService = {
  async getQuestions(params) {
    const response = await api.get("/questions", { params });
    return response.data.data;
  },

  async getQuestionById(id) {
    const response = await api.get(`/questions/${id}`);
    return response.data.data.question;
  },

  async getCategories() {
    const response = await api.get("/questions/categories");
    return response.data.data.categories;
  },

  async getDifficulties() {
    const response = await api.get("/questions/difficulties");
    return response.data.data.difficulties;
  },

  async getTopics() {
    const response = await api.get("/questions/topics");
    return response.data.data.topics;
  },

  async createQuestion(data) {
    const response = await api.post("/questions", data);
    return response.data.data.question;
  },
};
