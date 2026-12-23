import { isAxiosError } from "axios";
import type { Car, Entry, Fleet } from "../types/fleet";
import type { CarResponse, CarInput, FleetResponse } from "../types/api";
import { api } from "./client";

export async function getFleet(signal?: AbortSignal): Promise<Fleet> {
  const { data } = await api.get<FleetResponse>("/fleet", { signal });
  if (data.status !== "success" || !Array.isArray(data.data)) {
    throw new Error("Invalid fleet response.");
  }

  const history: Entry[] = [];
  const cars = data.data.map(({ id, name, plate, photo, rentals }) => {
    const car: Car = { id, name, plate, photo: photo ?? "", rental: null };
    for (const record of rentals) {
      const rental = {
        id: record.id,
        renter: record.renter,
        start: record.startDate,
        due: record.dueDate?.slice(0, 10) ?? "",
      };
      if (record.endDate) {
        history.push({ ...rental, name, plate, end: record.endDate });
      } else {
        car.rental = rental;
      }
    }
    return car;
  });
  history.sort((a, b) => b.end.localeCompare(a.end));
  return { cars, history };
}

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
