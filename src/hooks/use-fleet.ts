import type { Fleet, Rental, RentalInput } from "../types/fleet";
import { useState, useEffect } from "react";
import { getFleet, addFleet, updateCar, deleteCar } from "../api/fleet";
import type { CarInput } from "../types/api";
import { validateCar } from "../../lib/fleet";
import { createRental, updateRental, returnRental } from "../api/rentals";
const success = {
  add: "Car added",
  edit: "Car updated",
  rent: "Car marked as rented",
  return: "Car returned and available",
  update: "Rental updated",
  delete: "Car deleted",
};
export const useFleet = () => {
  const [fleet, setFleet] = useState<Fleet>({ cars: [], history: [] });
  const [message, setMessage] = useState("");
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (loadState !== "loading") return;
    const controller = new AbortController();
    getFleet(controller.signal)
      .then((loaded) => {
        if (controller.signal.aborted) return;
        setFleet(loaded);
        setLoadState("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadState("error");
      });
    return () => controller.abort();
  }, [loadState]);

  async function handleAddCar(input: CarInput) {
    const details = validateCar(fleet, input);
    const saved = await addFleet(details);
    setFleet((current) => ({ ...current, cars: [saved, ...current.cars] }));
    setMessage(success.add);
  }

  async function handleUpdateCar(carId: string, input: CarInput) {
    const details = validateCar(fleet, input, carId);
    const updated = await updateCar(carId, details);
    setFleet((current) => ({
      ...current,
      cars: current.cars.map((car) =>
        car.id === carId ? { ...car, ...updated } : car,
      ),
    }));
    setMessage(success.edit);
  }

  async function handleDeleteCar(carId: string) {
    const car = fleet.cars.find((item) => item.id === carId);
    if (!car) throw new Error("Car not found.");
    if (car.rental) throw new Error("Return this car before deleting it.");
    await deleteCar(carId);
    setFleet((current) => ({
      ...current,
      cars: current.cars.filter((item) => item.id !== carId),
    }));
    setMessage(success.delete);
  }

  async function handleCreateRental(carId: string, input: RentalInput) {
    const rental = await createRental({
      carId, customerName: input.renter, dueDate: input.due,
    });
    commitRental(carId, rental, success.rent);
  }

  async function handleUpdateRental(carId: string, input: RentalInput) {
    const rental = await updateRental(activeRentalId(carId), {
      customerName: input.renter, dueDate: input.due,
    });
    commitRental(carId, rental, success.update);
  }

  function activeRentalId(carId: string) {
    const id = fleet.cars.find((car) => car.id === carId)?.rental?.id;
    if (!id) throw new Error("This car has no active rental.");
    return id;
  }

  function commitRental(carId: string, rental: Rental, notice: string) {
    setFleet((current) => ({
      ...current,
      cars: current.cars.map((car) => car.id === carId ? { ...car, rental } : car),
    }));
    setMessage(notice);
  }

  async function handleReturnRental(carId: string) {
    const returned = await returnRental(activeRentalId(carId));
    const end = returned.end;
    if (!end) throw new Error("The server did not confirm the return.");
    setFleet((current) => {
      const car = current.cars.find((item) => item.id === carId);
      if (!car || car.rental?.id !== returned.id) return current;
      const entry = { ...returned, end, name: car.name, plate: car.plate };
      return {
        ...current,
        cars: current.cars.map((item) => item.id === carId ? { ...item, rental: null } : item),
        history: [entry, ...current.history],
      };
    });
    setMessage(success.return);
  }

  return {
    loadState, retry: () => setLoadState("loading"),
    fleet, message, dismissMessage: () => setMessage(""),
    handleAddCar, handleUpdateCar, handleDeleteCar,
    handleCreateRental, handleUpdateRental, handleReturnRental,
  };
};
