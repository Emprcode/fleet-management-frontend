import { useState } from "react";
import { X } from "lucide-react";
import { sydneyDay, type Car, type Fleet, type Change } from "../lib/fleet";
import { FleetDialog } from "./components/fleet-dialog";
import { AppHeader } from "./components/app-header";
import { FleetPage } from "./pages/fleet-page";
import { HistoryPage } from "./pages/history-page";
import { useFleet } from "./hooks/use-fleet";

type Modal = { action: Change["action"]; car?: Car };

export const FleetApp = ({ initial, now }: { initial: Fleet; now: number }) => {
  const { fleet, time, message, save } = useFleet(initial, now);
  const [history, setHistory] = useState(false);
  const [modal, setModal] = useState<Modal | null>(null);
  const today = sydneyDay(time);

  function open(action: Change["action"], car?: Car) {
    setModal({ action, car });
  }

  function saveChange(change: Change) {
    save(change);
    if (change.action === "add" || change.action === "clear") setHistory(false);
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
      {modal && (
        <FleetDialog
          {...modal}
          sample={fleet.sample}
          today={today}
          onSave={saveChange}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
};
