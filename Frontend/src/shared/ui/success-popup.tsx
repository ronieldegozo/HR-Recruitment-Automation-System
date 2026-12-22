"use client";

import { useSyncExternalStore } from "react";
import { getServerSuccess, getSuccess, subscribeSuccess } from "../api/success-state";

export function SuccessPopup() {
  const visible = useSyncExternalStore(subscribeSuccess, getSuccess, getServerSuccess);
  return visible ? <div className="success-popup" role="status" aria-live="polite">
    Changes saved successfully.
  </div> : null;
}
