import type { Modal } from "./types/dialog";
import type { Car, FleetAction } from "./types/fleet";
import { useState } from "react";
import { X } from "lucide-react";
import { sydneyDay } from "../lib/fleet";
import { RentalDialog, ReturnRentalDialog } from "./components/rental-dialog";
import { DeleteCarDialog, FleetDialog } from "./components/fleet-dialog";
import { AppHeader } from "./components/app-header";
import { FleetPage } from "./pages/fleet-page";
import { HistoryPage } from "./pages/history-page";
import { useFleet } from "./hooks/use-fleet";

export const FleetApp = () => {
  const {
    loadState, retry,
    fleet, message, dismissMessage, handleAddCar, handleUpdateCar, handleDeleteCar,
    handleCreateRental, handleUpdateRental, handleReturnRental,
  } = useFleet();
  const [history, setHistory] = useState(false);
  const [modal, setModal] = useState<Modal | null>(null);
  const today = sydneyDay();

  function open(action: FleetAction, car?: Car) {
    setModal({ action, car });
  }

  const close = () => setModal(null);

  return (
    <>
      <AppHeader history={history} navigate={setHistory} />
      {loadState === "loading" ? (
        <main className="wrap">
          <div className="empty" role="status">Loading fleet…</div>
        </main>
      ) : loadState === "error" ? (
        <main className="wrap">
          <div className="empty" role="alert">
            <h2>Couldn’t load your fleet</h2>
            <p>Check your connection and try again.</p>
            <button className="primary" onClick={retry}>Try again</button>
          </div>
        </main>
      ) : history ? (
        <HistoryPage
          entries={fleet.history}
          onViewFleet={() => setHistory(false)}
        />
      ) : (
        <FleetPage
          cars={fleet.cars}
          today={today}
          onAction={open}
        />
      )}
      {message && (
        <div className="toast" role="status">
          {message}
          <button type="button" aria-label="Dismiss message" onClick={dismissMessage}>
            <X size={16} />
          </button>
        </div>
      )}
      {modal?.action === "add" && (
        <FleetDialog onSave={handleAddCar} onClose={close} />
      )}
      {modal?.action === "edit" && modal.car && (
        <FleetDialog
          car={modal.car}
          onSave={handleUpdateCar.bind(null, modal.car.id)}
          onClose={close}
        />
      )}
      {(modal?.action === "rent" || modal?.action === "update") && modal.car && (
        <RentalDialog
          car={modal.car}
          today={today}
          onSave={modal.action === "rent"
            ? handleCreateRental.bind(null, modal.car.id)
            : handleUpdateRental.bind(null, modal.car.id)
          }
          onClose={close}
        />
      )}
      {modal?.action === "return" && modal.car && (
        <ReturnRentalDialog
          car={modal.car}
          onConfirm={handleReturnRental.bind(null, modal.car.id)}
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
    </>
  );
};
