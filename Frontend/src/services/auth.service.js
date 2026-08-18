import api from "./api";

export const authService = {
  async register(data) {
    const response = await api.post("/auth/register", data);
    if (response.data.data.token) {
      localStorage.setItem("token", response.data.data.token);
    }
    return response.data.data;
  },

  async login(email, password) {
    const response = await api.post("/auth/login", { email, password });
    if (response.data.data.token) {
      localStorage.setItem("token", response.data.data.token);
    }
    return response.data.data;
  },

  async getProfile() {
    const response = await api.get("/auth/profile");
    return response.data.data.user;
  },

  async updateProfile(data) {
    const response = await api.put("/auth/profile", data);
    return response.data.data.user;
  },

  logout() {
    localStorage.removeItem("token");
  },
};
