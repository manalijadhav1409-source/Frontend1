import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const userService = {
  async getProfile() {
    const token = localStorage.getItem("stayease_token");
    const response = await api.get("/users/profile", {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });
    return response.data;
  },

  async updateProfile(payload) {
    const token = localStorage.getItem("stayease_token");
    const response = await api.put("/users/profile", payload, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });
    return response.data;
  },

  async getBookings() {
    const token = localStorage.getItem("stayease_token");
    const response = await api.get("/bookings", {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });
    return response.data;
  },
};
