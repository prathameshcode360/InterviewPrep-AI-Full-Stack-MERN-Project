import api from "./api";

export const applicationService = {
  async getApplications(params) {
    const response = await api.get("/applications", { params });
    return response.data.data.applications;
  },

  async getApplicationById(id) {
    const response = await api.get(`/applications/${id}`);
    return response.data.data.application;
  },

  async createApplication(data) {
    const response = await api.post("/applications", data);
    return response.data.data.application;
  },

  async updateApplication(id, data) {
    const response = await api.put(`/applications/${id}`, data);
    return response.data.data.application;
  },

  async deleteApplication(id) {
    await api.delete(`/applications/${id}`);
  },
};
