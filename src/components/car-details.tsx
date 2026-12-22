import type { CarProps, PictureProps, PlateProps } from "../types/components";
import { CarFront } from "lucide-react";
export function Picture({ photo }: PictureProps) {
  if (!photo)
    return (
      <span className="noPhoto">
        <CarFront strokeWidth={1.2} />
      </span>
    );
  if (photo.length === 1) {
    const n = Number(photo);
    return (
      <span
        className="studio"
        style={{
          backgroundPosition:
            (n % 2 ? "100%" : "0%") +
            " " +
            [9.2, 52.4, 95.9][Math.floor(n / 2)] +
            "%",
        }}
      />
    );
  }
  return <img alt="" src={photo} />;
}
export function Plate({ text }: PlateProps) {
  return <span className="plate">{text}</span>;
}
export function Status({ car }: CarProps) {
  return (
    <span className={"status " + (car.rental ? "out" : "in")}>
      <i />
      {car.rental ? "Rented" : "Available"}
    </span>
  );
}

export function CarSummary({ car }: CarProps) {
  return (
    <div className="summary">
      <div className="mini">
        <Picture photo={car.photo} />
      </div>
      <div>
        <h2>{car.name}</h2>
        <Plate text={car.plate} />
      </div>
    </div>
  );
}
