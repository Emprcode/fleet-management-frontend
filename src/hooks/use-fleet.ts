import type { Change, Fleet } from "../types/fleet";
import { useState, useEffect } from "react";
import { apply } from "../../lib/fleet";
// API integration: enable these imports and blocks when the backend is ready.
// import type { CarInput, CreateRental } from "../types/api";
// import { getFleet, addFleet, updateCar, deleteCar, clearSampleData } from "../api/fleet";
// import { createRental, updateRental, returnRental } from "../api/rentals";
const success = {
  add: "Car added",
  edit: "Car updated",
  rent: "Car marked as rented",
  return: "Car returned and available",
  update: "Rental updated",
  delete: "Car deleted",
  clear: "Sample data cleared",
};
export const useFleet = (initial: Fleet, now: number) => {
  const [fleet, setFleet] = useState(initial);
  const [time, setTime] = useState(now);
  const [message, setMessage] = useState("");
  /* API loading example — enable when your backend is ready.
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const controller = new AbortController();
  getFleet(controller.signal)
    .then((data) => {
      if (!controller.signal.aborted) setFleet(data);
    })
    .catch((err: unknown) => {
      if (!controller.signal.aborted)
        setError(err instanceof Error ? err.message : "Could not load fleet.");
    })
    .finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
  return () => controller.abort();
}, []);
*/
  useEffect(() => {
    const timer = setInterval(() => setTime(Date.now()), 45000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(timer);
  }, [message]);
  function save(change: Change) {
    const updated = apply(fleet, change);
    setFleet(updated);
    setTime(Date.now());
    setMessage(success[change.action]);
  }
  /* API event handlers: enable and return these when connecting your events.
Each handler calls one API function. Await it in the event before closing a form,
and catch request errors there to keep the form open.

const handleAddCar = (car: CarInput) => {
  const updated = await addFleet(car);
  setFleet(updated);
  setTime(Date.now());
  setMessage("Car added");
}

const handleUpdateCar = (carId: string, car: CarInput) => {
  const updated = await updateCar(carId, car);
  setFleet(updated);
  setTime(Date.now());
  setMessage("Car updated");
}

const handleDeleteCar = (carId: string) => {
  const updated = await deleteCar(carId);
  setFleet(updated);
  setTime(Date.now());
  setMessage("Car deleted");
}

const handleClearSamples = () => {
  const updated = await clearSampleData();
  setFleet(updated);
  setTime(Date.now());
  setMessage("Sample data cleared");
}

const handleCreateRental = (rental: CreateRental) => {
  const updated = await createRental(rental);
  setFleet(updated);
  setTime(Date.now());
  setMessage("Car marked as rented");
}

const handleUpdateRental = (carId: string, rental: Omit<CreateRental, "carId">) => {
  const updated = await updateRental(carId, rental);
  setFleet(updated);
  setTime(Date.now());
  setMessage("Rental updated");
}

const handleReturnRental = (carId: string) => {
  const updated = await returnRental(carId);
  setFleet(updated);
  setTime(Date.now());
  setMessage("Car returned and available");
}

// Add these handlers to the hook return value:
// handleAddCar, handleUpdateCar, handleDeleteCar, handleClearSamples, handleCreateRental, handleUpdateRental, handleReturnRental
*/
  return { fleet, time, message, save };
}
