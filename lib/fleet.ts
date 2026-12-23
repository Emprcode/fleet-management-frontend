import type { CarDetails, Fleet } from "../src/types/fleet";
export const sydneyDay = (ms = Date.now()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Australia/Sydney" }).format(ms);
export const format = (date: string, year = false) =>
  new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: year ? "numeric" : undefined,
    timeZone: "Australia/Sydney",
  }).format(new Date(date));
export class Invalid extends Error {}
function clean(v: unknown, max: number, label: string) {
  if (v == null) return "";
  if (typeof v !== "string" || v.trim().length > max)
    throw new Invalid("Check the " + label + ".");
  return v.trim().replace(/\s+/g, " ");
}
export const regoKey = (s: string) => s.toUpperCase().replace(/[\s-]/g, "");

export function validateCar(fleet: Fleet, change: Partial<CarDetails>, id?: string): CarDetails {
  const name = clean(change.name, 60, "car name"),
    plate = clean(change.plate, 15, "registration").toUpperCase();
  const photo = clean(change.photo, 400000, "photo");
  if (!name || !regoKey(plate) || !/^[A-Z0-9 -]+$/.test(plate))
    throw new Invalid("Enter a car name and a valid registration.");
  if (
    fleet.cars.some(
      (c) =>
        c.id !== id &&
        regoKey(c.plate) === regoKey(plate),
    )
  )
    throw new Invalid("That registration is already in your fleet.");
  if (
    photo &&
    !/^[0-5]$/.test(photo) &&
    !/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*$/.test(photo)
  )
    throw new Invalid("Select a different photo.");
  return { name, plate, photo };
}
