"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { AlertCircle, X } from "lucide-react";
import { dismissError, getErrors, getServerErrors, subscribeErrors, type ErrorMessage } from "../api/error-events";

function ErrorDialog({ error }: { error: ErrorMessage }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  return <dialog ref={ref} className="error-popup" aria-labelledby="error-popup-title"
    aria-describedby="error-popup-message" onCancel={event => { event.preventDefault(); dismissError(error.id); }}>
    <div className="error-popup-header">
      <span className="error-popup-icon" aria-hidden="true"><AlertCircle size={22}/></span>
      <h2 id="error-popup-title">Something went wrong</h2>
      <button className="error-popup-close" aria-label="Close error" onClick={() => dismissError(error.id)}><X size={18}/></button>
    </div>
    <p id="error-popup-message">{error.message}</p>
    <div className="error-popup-actions">
      <button className="error-popup-confirm" onClick={() => dismissError(error.id)} autoFocus>OK</button>
    </div>
  </dialog>;
}

export function ErrorPopup() {
  const errors = useSyncExternalStore(subscribeErrors, getErrors, getServerErrors);
  return errors[0] ? <ErrorDialog key={errors[0].id} error={errors[0]}/> : null;
}
