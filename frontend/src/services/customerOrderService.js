
import customerApi from "./customerApi";

export const getMyOrders = async () => {
  const response = await customerApi.get("/orders/my-orders");
  return response.data;
};

export const getMyOrderById = async (id) => {
  const response = await customerApi.get(`/orders/my-orders/${id}`);
  return response.data;
};
