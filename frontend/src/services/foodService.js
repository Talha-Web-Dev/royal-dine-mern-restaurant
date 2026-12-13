
import api from "./api";

// Get all foods
export const getFoods = async () => {
  const response = await api.get("/foods");
  return response.data;
};

// Get one food
export const getFoodById = async (id) => {
  const response = await api.get(`/foods/${id}`);
  return response.data;
};

// Create food
export const createFood = async (foodData) => {
  const response = await api.post("/foods", foodData);
  return response.data;
};

// Update food
export const updateFood = async (id, foodData) => {
  const response = await api.put(`/foods/${id}`, foodData);
  return response.data;
};

// Delete food
export const deleteFood = async (id) => {
  const response = await api.delete(`/foods/${id}`);
  return response.data;
};
