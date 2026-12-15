"use client";

import { useRef, useState, useTransition } from "react";
import { addCopy } from "./add-copy";

export default function CopyForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <>
      <button onClick={() => dialog.current?.showModal()}>+ Add a copy</button>
      <dialog ref={dialog} aria-labelledby="add-title" onCancel={event => {
        if (pending) event.preventDefault();
      }}>
        <form className="auth-form" onSubmit={event => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          form.dataset.copyId ??= crypto.randomUUID();
          data.set("copyId", form.dataset.copyId);
          startTransition(async () => {
            const error = await addCopy(data).catch(() => "Connection lost. Please retry.");
            setMessage(error);
            if (!error) {
              delete form.dataset.copyId;
              form.reset();
              dialog.current?.close();
            }
          });
        }}>
          <h2 id="add-title">Add a copy</h2>
          <label>Artist<input name="artist" required readOnly={pending} /></label>
          <label>Album<input name="album" required readOnly={pending} /></label>
          <label>Format
            <select name="format" disabled={pending} required>
              <option value="vinyl">Vinyl</option>
              <option value="cd">CD</option>
              <option value="cassette">Cassette</option>
            </select>
          </label>
          <label>Pressing (optional)<input name="pressing" readOnly={pending} /></label>
          {message && <p role="alert">{message}</p>}
          <div className="actions">
            <button type="button" disabled={pending} onClick={() => dialog.current?.close()}>Cancel</button>
            <button disabled={pending}>{pending ? "Saving…" : "Save to collection"}</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
