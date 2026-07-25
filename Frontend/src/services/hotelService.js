import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const hotelService = {
  async getHotels(params = {}) {
    const response = await api.get("/hotels", { params });
    return response.data;
  },

  async getHotelById(id) {
    const response = await api.get(`/hotels/${id}`);
    return response.data;
  },
};
