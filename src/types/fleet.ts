export interface RentalInput {
  renter: string;
  due: string;
}

export interface Rental extends RentalInput {
  id: string;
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
  cars: Car[];
  history: Entry[];
}

export type FleetAction = "add" | "edit" | "rent" | "return" | "update" | "delete";

export interface SearchRecord {
  name: string;
  plate: string;
  renter?: string;
}
