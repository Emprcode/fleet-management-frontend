import { useState, useEffect, useRef, type FormEvent } from "react";
import { X, Camera, Check, ChevronDown, Info } from "lucide-react";
import { format, sydneyDay, type Car, type Change } from "../../lib/fleet";
import { Picture, Plate } from "./car-details";
import { sampleCars } from "../../lib/sample-data";
const actionLabels = {
  add: "Add car",
  edit: "Edit car",
  rent: "Rent out",
  return: "Return car",
  update: "Edit rental",
  delete: "Delete car",
  clear: "Clear sample data",
};
async function processFile(f: File) {
  if (f.size > 15000000 || !/^image\/(jpeg|png|webp|avif)$/.test(f.type))
    throw Error("Choose a JPG, PNG, WebP or AVIF under 15 MB.");
  const img = await createImageBitmap(f).catch(() => {
    throw Error("Could not read this photo. Try another file.");
  });
  const cv = document.createElement("canvas"),
    scale = Math.min(1, 880 / img.width, 650 / img.height);
  cv.width = Math.max(1, Math.round(img.width * scale));
  cv.height = Math.max(1, Math.round(img.height * scale));
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.drawImage(img, 0, 0, cv.width, cv.height);
  img.close();
  for (const quality of [0.85, 0.68, 0.5, 0.32]) {
    const src = cv.toDataURL("image/jpeg", quality);
    if (src.length < 399000) return src;
  }
  throw Error("Please choose a smaller photo.");
}

export function FleetDialog({ action, car: current, sample, today, onSave, onClose }: { action: Change["action"]; car?: Car; sample: boolean; today: string; onSave: (change: Change) => void; onClose: () => void }) {
const [photo,setPhoto] = useState(current?.photo || "");
const [processing,setProcessing] = useState(false);
const [busy,setBusy] = useState(false);
const [error,setError] = useState("");
const dialog = useRef<HTMLDialogElement>(null), file = useRef<HTMLInputElement>(null);
function close() { if (!busy && !processing) onClose(); }
useEffect(() => { const element = dialog.current; element?.showModal(); return () => element?.close(); }, []);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || processing || !action) return;
    setError("");
    setBusy(true);
    const fields = new FormData(e.currentTarget);
    const get = (key: string) => String(fields.get(key) ?? "");
    try {
      onSave({
        action,
        id: current?.id,
        photo,
        name: get("name"),
        plate: get("plate"),
        renter: get("renter"),
        due: get("due"),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please check the form.");
    } finally {
      setBusy(false);
    }
  }
return (<dialog
          ref={dialog}
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          aria-labelledby="formTitle"
        >
          <form onSubmit={submit}>
            <div className="modalHead">
              <h2 id="formTitle">{actionLabels[action]}</h2>
              <button
                type="button"
                className="more"
                aria-label="Close"
                onClick={close}
              >
                <X />
              </button>
            </div>
            {current && action !== "edit" && (
              <div className="summary">
                <div className="mini">
                  <Picture photo={current.photo} />
                </div>
                <div>
                  <h2>{current.name}</h2>
                  <Plate text={current.plate} />
                </div>
              </div>
            )}
            {(action === "add" || action === "edit") && (
              <>
                {sample && (
                  <p className="hint">
                    <Info size={17} />
                    {action === "add"
                      ? "Your first car will replace all sample data."
                      : "This is a sample car. Adding your first car clears all sample data."}
                  </p>
                )}
                <label>
                  Car name
                  <input
                    required
                    name="name"
                    placeholder="e.g. Toyota Corolla"
                    maxLength={60}
                    defaultValue={current?.name}
                  />
                </label>
                <label>
                  Registration number
                  <input
                    required
                    name="plate"
                    placeholder="e.g. ABC 123"
                    style={{ textTransform: "uppercase" }}
                    maxLength={15}
                    defaultValue={current?.plate}
                  />
                </label>
                <div className="photoLabel">
                  Car photo <small>Optional</small>
                </div>
                <input
                  type="file"
                  hidden
                  ref={file}
                  accept="image/jpeg,image/webp,image/png,image/avif"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (!f) return;
                    setProcessing(true);
                    setError("");
                    try {
                      setPhoto(await processFile(f));
                    } catch (err) {
                      setError((err as Error).message);
                    } finally {
                      setProcessing(false);
                    }
                  }}
                />
                <div className="uploads">
                  {photo && (
                    <div className="mini">
                      <Picture photo={photo} />
                    </div>
                  )}
                  <button
                    className="secondary"
                    type="button"
                    disabled={processing}
                    onClick={() => file.current?.click()}
                  >
                    <Camera size={17} />
                    {processing
                      ? "Loading…"
                      : photo
                        ? "Change photo"
                        : "Upload photo"}
                  </button>
                  {photo && (
                    <button
                      type="button"
                      className="remove"
                      onClick={() => setPhoto("")}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <details>
                  <summary>
                    Choose a stock image <ChevronDown size={16} />
                  </summary>
                  <div className="stock">
                    {sampleCars.map(({ name: s, photo: stockPhoto }) => (
                      <button
                        type="button"
                        title={s}
                        aria-label={s}
                        key={s}
                        aria-pressed={photo === stockPhoto}
                        onClick={() => setPhoto(stockPhoto)}
                      >
                        <Picture photo={stockPhoto} />
                      </button>
                    ))}
                  </div>
                </details>
              </>
            )}
            {(action === "rent" || action === "update") && (
              <>
                <label>
                  Renter name <small>Optional</small>
                  <input
                    name="renter"
                    maxLength={80}
                    placeholder="Enter a name"
                    defaultValue={current?.rental?.renter}
                  />
                </label>
                <label>
                  Due back <small>Optional</small>
                  <input
                    type="date"
                    name="due"
                    min={
                      current?.rental
                        ? sydneyDay(Date.parse(current.rental.start))
                        : today
                    }
                    defaultValue={current?.rental?.due}
                  />
                </label>
                <p>
                  {current?.rental
                    ? "Rented on " + format(current.rental.start, true)
                    : "The rental starts today, " + format(today, true) + "."}
                </p>
              </>
            )}
            {action === "return" && current?.rental && (
              <p>
                Rented{" "}
                {current.rental.renter
                  ? "to " + current.rental.renter + " "
                  : ""}
                since {format(current.rental.start, true)}. Confirm the return
                to make this car available again.
              </p>
            )}
            {action === "delete" && (
              <p>
                Remove this car from your fleet? Completed rentals will stay in
                your history.
              </p>
            )}
            {action === "clear" && (
              <p>
                Remove the example cars and their rental history to start with
                an empty fleet?
              </p>
            )}
            {error && (
              <p role="alert" className="warning">
                {error}
              </p>
            )}
            <div className="actions">
              <button
                type="button"
                className="secondary"
                onClick={close}
                disabled={busy || processing}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={
                  "primary " +
                  (["delete", "clear"].includes(action) ? "danger" : "")
                }
                disabled={busy || processing}
              >
                {busy ? (
                  "Saving…"
                ) : action === "return" ? (
                  <>
                    <Check size={18} />
                    Confirm return
                  </>
                ) : action === "edit" || action === "update" ? (
                  "Save changes"
                ) : (
                  actionLabels[action]
                )}
              </button>
            </div>
          </form>
        </dialog>);
}
