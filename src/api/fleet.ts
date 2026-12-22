import type { Fleet } from "../types/fleet";
import type { CarInput } from "../types/api";
import { api } from "./client";

// Proposed backend contract: all endpoints return the complete updated fleet.
// Adjust paths and response mapping to match your backend before enabling.
export const getFleet = async (signal?: AbortSignal): Promise<Fleet> => {
  const { data } = await api.get<Fleet>("/fleet", { signal });
  return data;
};

export const addFleet = async (car: CarInput): Promise<Fleet> => {
  const { data } = await api.post<Fleet>("/fleet", car);
  return data;
};

export const updateCar = async (
  carId: string,
  car: CarInput,
): Promise<Fleet> => {
  const { data } = await api.put<Fleet>(
    `/cars/${encodeURIComponent(carId)}`,
    car,
  );
  return data;
};

export const deleteCar = async (carId: string): Promise<Fleet> => {
  const { data } = await api.delete<Fleet>(
    `/cars/${encodeURIComponent(carId)}`,
  );
  return data;
};

export const clearSampleData = async (): Promise<Fleet> => {
  const { data } = await api.delete<Fleet>("/fleet/samples");
  return data;
};
