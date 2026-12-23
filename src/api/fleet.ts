import { isAxiosError } from "axios";
import type { Car, Fleet } from "../types/fleet";
import type { CarResponse, CarInput } from "../types/api";
import { api } from "./client";

// Proposed contract for fetching the fleet.
// Adjust paths and response mapping to match your backend before enabling.
export const getFleet = async (signal?: AbortSignal): Promise<Fleet> => {
  const { data } = await api.get<Fleet>("/fleet", { signal });
  return data;
};

export const addFleet = async (car: CarInput): Promise<Car> => {
  const { data } = await api.post<CarResponse>("/fleet", car);
  if (data.status !== "success" || !data.data?.id) {
    throw new Error("The server did not return the saved car.");
  }
  const { id, name, plate, photo } = data.data;
  return { id, name, plate, photo: photo ?? "", rental: null };
};

export async function updateCar(carId: string, car: CarInput) {
  const { data } = await api.put<CarResponse>(
    `/fleet/${encodeURIComponent(carId)}`,
    car,
  );
  if (data.status !== "success" || data.data?.id !== carId) {
    throw new Error("The server did not return the updated car.");
  }
  const { name, plate, photo } = data.data;
  return { name, plate, photo: photo ?? "" };
}

export async function deleteCar(carId: string): Promise<void> {
  try {
    const response = await api.delete(`/fleet/${encodeURIComponent(carId)}`);
    if (response.status !== 204) throw new Error("Deletion was not confirmed.");
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 409) {
      throw new Error("This car has rental records and cannot be deleted.");
    }
    if (isAxiosError(error) && error.response?.status === 404) {
      throw new Error("Car not found.");
    }
    throw error;
  }
}

export const clearSampleData = async (): Promise<Fleet> => {
  const { data } = await api.delete<Fleet>("/fleet/samples");
  return data;
};
