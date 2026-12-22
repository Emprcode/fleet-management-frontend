import type { ReactNode } from "react";
import type { Car, Entry, Fleet, FleetAction } from "./fleet";

export interface FleetAppProps {
  initial: Fleet;
  now: number;
}

export interface AppHeaderProps {
  history: boolean;
  time: number;
  navigate: (history: boolean) => void;
}

export interface SearchBoxProps {
  search: string;
  onChange: (value: string) => void;
  history: boolean;
}

export interface FleetPageProps {
  cars: Car[];
  today: string;
  sampleNotice: ReactNode;
  onAction: (action: FleetAction, car?: Car) => void;
}

export interface HistoryPageProps {
  entries: Entry[];
  sampleNotice: ReactNode;
  onViewFleet: () => void;
}

export interface CarProps {
  car: Car;
}

export interface CarCardProps extends CarProps {
  today: string;
  onAction: (action: FleetAction, car: Car) => void;
}

export interface PictureProps {
  photo: string;
}

export interface PlateProps {
  text: string;
}
