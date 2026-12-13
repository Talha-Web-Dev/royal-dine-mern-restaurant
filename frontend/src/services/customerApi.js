
import axios from "axios";

const customerApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

customerApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("royal-dine-customer-token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default customerApi;
