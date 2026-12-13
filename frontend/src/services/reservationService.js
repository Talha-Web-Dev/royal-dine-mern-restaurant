import customerApi from "./customerApi";

export const createReservation = async (reservationData) => {
  const response = await customerApi.post(
    "/reservations",
    reservationData
  );

  return response.data;
};