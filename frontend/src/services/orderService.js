import api from "./api";

// Place order
export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};

// Get all orders
export const getOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

// Get one order
export const getOrderById = async (id) => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
};

// Update order status
export const updateOrderStatus = async (id, orderStatus) => {
  const response = await api.patch(`/orders/${id}/status`, {
    orderStatus,
  });

  return response.data;
};