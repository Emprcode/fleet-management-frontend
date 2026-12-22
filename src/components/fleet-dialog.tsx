import type { CarConfirmationProps, ConfirmationProps, FleetDialogProps } from "../types/dialog";
import { useRef, useState } from "react";
import { Camera, ChevronDown, Info } from "lucide-react";
import { sampleCars } from "../../lib/sample-data";
import { CarSummary, Picture } from "./car-details";
import { Dialog } from "./dialog";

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

export function FleetDialog({ car: current, sample, onSave, onClose }: FleetDialogProps) {
  const [photo, setPhoto] = useState(current?.photo || "");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const file = useRef<HTMLInputElement>(null);

  function saveCar(fields: FormData) {
    return onSave({
      name: String(fields.get("name") ?? ""),
      plate: String(fields.get("plate") ?? ""),
      photo,
    });
  }

  return (
    <Dialog
      title={current ? "Edit car" : "Add car"}
      confirm={current ? "Save changes" : "Add car"}
      processing={processing}
      onSubmit={saveCar}
      onClose={onClose}
    >
      {sample && (
        <p className="hint">
          <Info size={17} />
          {!current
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
      {error && <p role="alert" className="warning">{error}</p>}
    </Dialog>
  );
}

export function DeleteCarDialog({ car, onConfirm, onClose }: CarConfirmationProps) {
  return (
    <Dialog title="Delete car" danger onSubmit={onConfirm} onClose={onClose}>
      <CarSummary car={car} />
      <p>
        Remove this car from your fleet? Completed rentals will stay in
        your history.
      </p>
    </Dialog>
  );
}

export function ClearSamplesDialog({ onConfirm, onClose }: ConfirmationProps) {
  return (
    <Dialog title="Clear sample data" danger onSubmit={onConfirm} onClose={onClose}>
      <p>
        Remove the example cars and their rental history to start with
        an empty fleet?
      </p>
    </Dialog>
  );
}
