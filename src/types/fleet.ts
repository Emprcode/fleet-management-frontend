export interface RentalInput {
  renter: string;
  due: string;
}

export interface Rental extends RentalInput {
  start: string;
}

export interface CarDetails {
  name: string;
  plate: string;
  photo: string;
}

export interface Car extends CarDetails {
  id: string;
  rental: Rental | null;
}

export interface Entry extends Rental {
  name: string;
  plate: string;
  end: string;
}

export interface Fleet {
  sample: boolean;
  cars: Car[];
  history: Entry[];
  version: string;
}

export type FleetAction = "add" | "edit" | "rent" | "return" | "update" | "delete" | "clear";

export interface Change extends Partial<CarDetails>, Partial<RentalInput> {
  action: FleetAction;
  id?: string;
}

export interface SampleCar extends CarDetails {
  rental?: {
    renter: string;
    startedDaysAgo: number;
    dueInDays: number;
  };
}

export interface SearchRecord {
  name: string;
  plate: string;
  renter?: string;
}
