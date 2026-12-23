import type { FleetAppProps } from "./types/components";
import type { Modal } from "./types/dialog";
import type { Car, Change, FleetAction } from "./types/fleet";
import { useState } from "react";
import { X } from "lucide-react";
import { sydneyDay } from "../lib/fleet";
import { RentalDialog, ReturnRentalDialog } from "./components/rental-dialog";
import { ClearSamplesDialog, DeleteCarDialog, FleetDialog } from "./components/fleet-dialog";
import { AppHeader } from "./components/app-header";
import { FleetPage } from "./pages/fleet-page";
import { HistoryPage } from "./pages/history-page";
import { useFleet } from "./hooks/use-fleet";

export const FleetApp = ({ initial, now }: FleetAppProps) => {
  const { fleet, time, message, save, handleAddCar, handleUpdateCar, handleDeleteCar } = useFleet(initial, now);
  const [history, setHistory] = useState(false);
  const [modal, setModal] = useState<Modal | null>(null);
  const today = sydneyDay(time);

  function open(action: FleetAction, car?: Car) {
    setModal({ action, car });
  }

  const close = () => setModal(null);

  function saveChange(change: Change) {
    save(change);
    if (change.action === "clear") setHistory(false);
  }

  const sampleNotice = fleet.sample ? (
    <button
      className="demo"
      onClick={() => open("clear")}
      title="Clear sample data"
    >
      Sample data <X size={14} />
    </button>
  ) : null;

  return (
    <>
      <AppHeader history={history} time={time} navigate={setHistory} />
      {history ? (
        <HistoryPage
          entries={fleet.history}
          sampleNotice={sampleNotice}
          onViewFleet={() => setHistory(false)}
        />
      ) : (
        <FleetPage
          cars={fleet.cars}
          today={today}
          sampleNotice={sampleNotice}
          onAction={open}
        />
      )}
      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}
      {modal?.action === "add" && (
        <FleetDialog sample={fleet.sample} onSave={handleAddCar} onClose={close} />
      )}
      {modal?.action === "edit" && modal.car && (
        <FleetDialog
          car={modal.car}
          sample={fleet.sample}
          onSave={handleUpdateCar.bind(null, modal.car.id)}
          onClose={close}
        />
      )}
      {(modal?.action === "rent" || modal?.action === "update") && modal.car && (
        <RentalDialog
          car={modal.car}
          today={today}
          onSave={(input) => saveChange({ action: modal.action, id: modal.car?.id, ...input })}
          onClose={close}
        />
      )}
      {modal?.action === "return" && modal.car && (
        <ReturnRentalDialog
          car={modal.car}
          onConfirm={() => saveChange({ action: "return", id: modal.car?.id })}
          onClose={close}
        />
      )}
      {modal?.action === "delete" && modal.car && (
        <DeleteCarDialog
          car={modal.car}
          onConfirm={handleDeleteCar.bind(null, modal.car.id)}
          onClose={close}
        />
      )}
      {modal?.action === "clear" && (
        <ClearSamplesDialog onConfirm={() => saveChange({ action: "clear" })} onClose={close} />
      )}
    </>
  );
};
