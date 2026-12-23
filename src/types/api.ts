export interface CarInput {
  name: string;
  plate: string;
  photo?: string;
}

export interface CreateRental {
  carId: string;
  customerName: string;
  dueDate: string; // YYYY-MM-DD in Sydney
}

export type UpdateRental = Omit<CreateRental, "carId">;

export interface CarRecord {
  id: string;
  name: string;
  plate: string;
  photo: string | null;
}

export interface RentalRecord {
  id: string;
  carId: string;
  renter: string;
  startDate: string;
  dueDate: string | null;
  endDate: string | null;
}

export interface FleetRecord extends CarRecord {
  rentals: RentalRecord[];
}

export interface ApiResponse<T> {
  status: "success";
  data: T;
}

export type CarResponse = ApiResponse<CarRecord>;
export type RentalResponse = ApiResponse<RentalRecord>;
export type FleetResponse = ApiResponse<FleetRecord[]>;
