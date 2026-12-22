import type { ReactNode } from "react";
import type { Car, CarDetails, FleetAction, RentalInput } from "./fleet";

export interface Modal {
  action: FleetAction;
  car?: Car;
}

interface Closeable {
  onClose: () => void;
}

export interface DialogProps extends Closeable {
  title: string;
  children: ReactNode;
  confirm?: ReactNode;
  danger?: boolean;
  processing?: boolean;
  onSubmit: (fields: FormData) => void | Promise<void>;
}

export interface FleetDialogProps extends Closeable {
  car?: Car;
  sample: boolean;
  onSave: (input: CarDetails) => void | Promise<void>;
}

export interface RentalDialogProps extends Closeable {
  car: Car;
  today: string;
  onSave: (input: RentalInput) => void | Promise<void>;
}

export interface ConfirmationProps extends Closeable {
  onConfirm: () => void | Promise<void>;
}

export interface CarConfirmationProps extends ConfirmationProps {
  car: Car;
}
