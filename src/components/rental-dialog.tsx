import type { CarConfirmationProps, RentalDialogProps } from "../types/dialog";
import { Check } from "lucide-react";
import { format, sydneyDay } from "../../lib/fleet";
import { CarSummary } from "./car-details";
import { Dialog } from "./dialog";

export function RentalDialog({ car, today, onSave, onClose }: RentalDialogProps) {
  function saveRental(fields: FormData) {
    return onSave({
      renter: String(fields.get("renter") ?? ""),
      due: String(fields.get("due") ?? ""),
    });
  }

  return (
    <Dialog
      title={car.rental ? "Edit rental" : "Rent out"}
      confirm={car.rental ? "Save changes" : "Rent out"}
      onSubmit={saveRental}
      onClose={onClose}
    >
      <CarSummary car={car} />
      <label>
        Renter name <small>Optional</small>
        <input
          name="renter"
          maxLength={80}
          placeholder="Enter a name"
          defaultValue={car.rental?.renter}
        />
      </label>
      <label>
        Due back <small>Optional</small>
        <input
          type="date"
          name="due"
          min={
            car.rental
              ? sydneyDay(Date.parse(car.rental.start))
              : today
          }
          defaultValue={car.rental?.due}
        />
      </label>
      <p>
        {car.rental
          ? "Rented on " + format(car.rental.start, true)
          : "The rental starts today, " + format(today, true) + "."}
      </p>
    </Dialog>
  );
}

export function ReturnRentalDialog({ car, onConfirm, onClose }: CarConfirmationProps) {
  if (!car.rental) return null;
  return (
    <Dialog
      title="Return car"
      confirm={<><Check size={18} /> Confirm return</>}
      onSubmit={onConfirm}
      onClose={onClose}
    >
      <CarSummary car={car} />
      <p>
        Rented{" "}
        {car.rental.renter
          ? "to " + car.rental.renter + " "
          : ""}
        since {format(car.rental.start, true)}. Confirm the return
        to make this car available again.
      </p>
    </Dialog>
  );
}
