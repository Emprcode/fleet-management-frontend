import { CarFront } from "lucide-react";
import type { Car } from "../../lib/fleet";
export function Picture({ photo }: { photo: string }) {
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
export function Plate({ text }: { text: string }) {
  return <span className="plate">{text}</span>;
}
export function Status({ car }: { car: Car }) {
  return (
    <span className={"status " + (car.rental ? "out" : "in")}>
      <i />
      {car.rental ? "Rented" : "Available"}
    </span>
  );
}
