import type { Fleet } from "../types/fleet";
import type { CreateRental, UpdateRental } from "../types/api";
import { api } from "./client";

// Proposed backend endpoints; both return the complete updated Fleet.
// The server must validate the customer/date and enforce car availability.
export const createRental = async (rental: CreateRental): Promise<Fleet> => {
  const { data } = await api.post<Fleet>("/rentals", rental);
  return data;
};

export const returnRental = async (carId: string): Promise<Fleet> => {
  const { data } = await api.post<Fleet>(
    `/cars/${encodeURIComponent(carId)}/return`,
  );
  return data;
};

// Updates the active rental for this car.
export const updateRental = async (
  carId: string,
  rental: UpdateRental,
): Promise<Fleet> => {
  const { data } = await api.patch<Fleet>(
    `/cars/${encodeURIComponent(carId)}/rental`,
    rental,
  );
  return data;
};
