import { isAxiosError, type AxiosResponse } from "axios";
import type { CreateRental, RentalResponse, UpdateRental } from "../types/api";
import { api } from "./client";

async function readRental(request: Promise<AxiosResponse<RentalResponse>>) {
  try {
    const { data } = await request;
    if (data.status !== "success" || !data.data?.id) {
      throw new Error("The server did not confirm the rental.");
    }
    const { id, renter, startDate, dueDate, endDate } = data.data;
    return { id, renter, start: startDate, due: dueDate?.slice(0, 10) ?? "", end: endDate };
  } catch (error) {
    if (isAxiosError(error) && typeof error.response?.data?.message === "string") {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
}

export function createRental(input: CreateRental) {
  return readRental(api.post("/rentals", input));
}

export function updateRental(id: string, input: UpdateRental) {
  return readRental(api.patch(`/rentals/${encodeURIComponent(id)}`, input));
}

export function returnRental(id: string) {
  return readRental(api.post(`/rentals/${encodeURIComponent(id)}/return`));
}
