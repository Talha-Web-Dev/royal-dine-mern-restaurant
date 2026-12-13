import api from "./api";

export const getReservations = async () => {
  const response = await api.get("/reservations");
  return response.data;
};

export const updateReservationStatus = async (id, status) => {
  const response = await api.patch(
    `/reservations/${id}/status`,
    { status }
  );

  return response.data;
};