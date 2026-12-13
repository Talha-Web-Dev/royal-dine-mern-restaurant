
import api from "./api";

// Public: Submit contact message
export const submitContactMessage = async (data) => {
  const response = await api.post("/contact", data);
  return response.data;
};

// Admin: Get all messages
export const getContactMessages = async (params = {}) => {
  const response = await api.get("/contact/admin", {
    params,
  });

  return response.data;
};

// Admin: Get message statistics
export const getContactMessageStats = async () => {
  const response = await api.get("/contact/admin/stats");
  return response.data;
};

// Admin: Get single message
export const getContactMessageById = async (id) => {
  const response = await api.get(`/contact/admin/${id}`);
  return response.data;
};

// Admin: Update message status
export const updateContactMessageStatus = async (
  id,
  status
) => {
  const response = await api.patch(
    `/contact/admin/${id}/status`,
    { status }
  );

  return response.data;
};

// Admin: Delete message
export const deleteContactMessage = async (id) => {
  const response = await api.delete(`/contact/admin/${id}`);
  return response.data;
};
