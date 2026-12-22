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
