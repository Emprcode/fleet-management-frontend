import type { Car, Entry, FleetAction } from "./fleet";

export interface AppHeaderProps {
  history: boolean;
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
  onAction: (action: FleetAction, car?: Car) => void;
}

export interface HistoryPageProps {
  entries: Entry[];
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
