import customerApi from "./customerApi";

export const getMyReservations = async () => {
  const response = await customerApi.get(
    "/reservations/my-reservations"
  );

  return response.data;
};

export const cancelMyReservation = async (id) => {
  const response = await customerApi.patch(
    `/reservations/my-reservations/${id}/cancel`
  );

  return response.data;
};