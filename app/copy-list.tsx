"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { updateCopy } from "./update-copy";

const formats = { vinyl: "Vinyl", cd: "CD", cassette: "Cassette" };

export type Copy = {
  id: string;
  format: keyof typeof formats;
  pressing: string | null;
  condition: string | null;
  purchase_price: number | null;
  currency: string | null;
  notes: string | null;
  albums: { artist: string; title: string };
};

export default function CopyList({ copies }: { copies: Copy[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Copy | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || pending) return;
    const form = new FormData(event.currentTarget);
    startTransition(async () => {
      const error = await updateCopy(selected.id, form).catch(() => "Connection lost. Please retry.");
      setMessage(error);
      if (!error) dialog.current?.close();
    });
  }

  return (
    <>
      <ul className="copies">
        {copies.map(copy => (
          <li key={copy.id}>
            <div>
              <h2>{copy.albums.title}</h2>
              <p>{copy.albums.artist}</p>
            </div>
            <div>
              <strong>{formats[copy.format]}</strong>
              {copy.pressing && <p>{copy.pressing}</p>}
              {copy.condition && <p>{copy.condition}</p>}
              <button onClick={() => {
                setSelected(copy);
                setMessage(null);
                dialog.current?.showModal();
              }}>View details</button>
            </div>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-labelledby="copy-title"
        onCancel={event => { if (pending) event.preventDefault(); }}
        onClose={() => setSelected(null)}>
        {selected && (
          <form className="auth-form details" onSubmit={save}>
            <div>
              <h2 id="copy-title">{selected.albums.title}</h2>
              <p>{selected.albums.artist} · {formats[selected.format]}</p>
            </div>
            <label>Condition
              <input name="condition" defaultValue={selected.condition ?? ""} readOnly={pending} />
            </label>
            <label>Pressing
              <input name="pressing" defaultValue={selected.pressing ?? ""} readOnly={pending} />
            </label>
            <div className="purchase">
              <label>Purchase price
                <input name="price" type="number" min="0" max="9999999999.99" step="0.01"
                  defaultValue={selected.purchase_price?.toFixed(2) ?? ""} readOnly={pending} />
              </label>
              <label>Currency
                <input name="currency" placeholder="CAD" maxLength={3}
                  defaultValue={selected.currency ?? ""} readOnly={pending} />
              </label>
            </div>
            <label>Notes
              <textarea name="notes" rows={3} defaultValue={selected.notes ?? ""} readOnly={pending} />
            </label>
            {message && <p role="alert">{message}</p>}
            <div className="actions">
              <button type="button" disabled={pending} onClick={() => dialog.current?.close()}>Cancel</button>
              <button disabled={pending}>{pending ? "Saving…" : "Save changes"}</button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
