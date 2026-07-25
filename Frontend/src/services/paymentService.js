import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const paymentService = {
  async createPayment(payload) {
    const token = localStorage.getItem("stayease_token");
    const response = await api.post("/payments", payload, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });
    return response.data;
  },

  async getPayments() {
    const token = localStorage.getItem("stayease_token");
    const response = await api.get("/payments", {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });
    return response.data;
  },
};
