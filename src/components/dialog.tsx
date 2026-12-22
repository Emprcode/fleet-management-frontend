import type { DialogProps } from "../types/dialog";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";

export function Dialog({
  title, children, confirm, danger, processing, onClose, onSubmit,
}: DialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const locked = busy || processing;

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  function close() {
    if (!locked) onClose();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked) return;
    setError("");
    setBusy(true);
    try {
      await onSubmit(new FormData(event.currentTarget));
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please check the form.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <form onSubmit={submit}>
        <div className="modalHead">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="more" aria-label="Close" onClick={close} disabled={locked}>
            <X />
          </button>
        </div>
        {children}
        {error && <p role="alert" className="warning">{error}</p>}
        <div className="actions">
          <button type="button" className="secondary" onClick={close} disabled={locked}>
            Cancel
          </button>
          <button type="submit" className={danger ? "primary danger" : "primary"} disabled={locked}>
            {busy ? "Saving…" : confirm ?? title}
          </button>
        </div>
      </form>
    </dialog>
  );
}
