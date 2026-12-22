"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getPendingRequests, getServerPendingRequests, subscribeRequests } from "../api/request-state";

export function RequestIndicator() {
  const pending = useSyncExternalStore(subscribeRequests, getPendingRequests, getServerPendingRequests);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!pending) { setVisible(false); return; }
    const timer = window.setTimeout(() => setVisible(true), 180);
    return () => window.clearTimeout(timer);
  }, [pending > 0]);

  if (!visible || !pending) return null;
  return <>
    <div className="request-progress" aria-hidden="true"><span/></div>
    <div className="request-indicator" role="status" aria-live="polite">
      <span className="request-spinner" aria-hidden="true"/> Loading…
    </div>
  </>;
}