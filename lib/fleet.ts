export type Rental = { start: string; renter: string; due: string };
export type Car = {
  id: string;
  name: string;
  plate: string;
  photo: string;
  rental: Rental | null;
};
export type Entry = Rental & { name: string; plate: string; end: string };
export type Fleet = {
  sample: boolean;
  cars: Car[];
  history: Entry[];
  version: string;
};
export const sydneyDay = (ms = Date.now()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Australia/Sydney" }).format(ms);
export const format = (date: string, year = false) =>
  new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: year ? "numeric" : undefined,
    timeZone: "Australia/Sydney",
  }).format(new Date(date));
export { createSampleFleet as example } from "./sample-data.ts";
export type Change = {
  action: "add" | "edit" | "rent" | "return" | "update" | "delete" | "clear";
  id?: string;
  name?: string;
  plate?: string;
  photo?: string;
  renter?: string;
  due?: string;
};
export class Invalid extends Error {}
function clean(v: unknown, max: number, label: string) {
  if (v == null) return "";
  if (typeof v !== "string" || v.trim().length > max)
    throw new Invalid("Check the " + label + ".");
  return v.trim().replace(/\s+/g, " ");
}
export const regoKey = (s: string) => s.toUpperCase().replace(/[\s-]/g, "");
export function apply(
  fleet: Fleet,
  change: Change,
  now = new Date().toISOString(),
): Fleet {
  const { action, id } = change;
  const next = structuredClone(fleet);
  if (action === "clear" || action === "add") {
    if (action === "clear" && !next.sample)
      throw new Invalid("Only sample data can be cleared.");
    if (next.sample) {
      next.sample = false;
      next.cars = [];
      next.history = [];
    }
    if (action === "clear") return next;
  }
  if (action === "edit" || action === "add") {
    const name = clean(change.name, 60, "car name"),
      plate = clean(change.plate, 15, "registration").toUpperCase();
    const photo = clean(change.photo, 400000, "photo");
    if (!name || !regoKey(plate) || !/^[A-Z0-9 -]+$/.test(plate))
      throw new Invalid("Enter a car name and a valid registration.");
    if (
      next.cars.some(
        (c) =>
          (action === "add" || c.id !== id) &&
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
    if (action === "add") {
      next.cars.unshift({
        id: crypto.randomUUID(),
        name,
        plate,
        photo,
        rental: null,
      });
      return next;
    }
    const c = next.cars.find((c) => c.id === id);
    if (!c) throw new Invalid("Car not found.");
    Object.assign(c, { name, plate, photo });
    return next;
  }
  const c = next.cars.find((c) => c.id === id);
  if (!c) throw new Invalid("Car not found.");
  if (action === "delete") {
    if (c.rental) throw new Invalid("Return this car before deleting it.");
    next.cars = next.cars.filter((x) => x.id !== id);
  } else if (action === "rent" || action === "update") {
    if ((action === "rent") === Boolean(c.rental))
      throw new Invalid("This rental status has changed.");
    const renter = clean(change.renter, 80, "renter name"),
      due = clean(change.due, 10, "return date");
    const start = c.rental?.start || now;
    if (
      due &&
      (!/^\d{4}-\d\d-\d\d$/.test(due) ||
        !Number.isFinite(Date.parse(due)) ||
        new Date(due).toISOString().slice(0, 10) !== due ||
        due < sydneyDay(Date.parse(start)))
    )
      throw new Invalid("Return date must be on or after the rental start.");
    c.rental = { renter, due, start };
  } else if (action === "return") {
    if (!c.rental) throw new Invalid("This car is already available.");
    next.history.unshift({
      ...c.rental,
      plate: c.plate,
      name: c.name,
      end: now,
    });
    c.rental = null;
  } else throw new Invalid("Unknown action.");
  return next;
}
