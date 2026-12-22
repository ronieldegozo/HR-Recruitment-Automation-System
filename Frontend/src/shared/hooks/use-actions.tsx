"use client";
import { useState } from "react";
import { ActionDialog, type Action } from "../ui/action-dialog";

export function useActions(token: string, onDone?: (action: Action) => void) {
  const [action, setAction] = useState<Action | null>(null);
  const [revision, setRevision] = useState(0);
  function refresh() { setRevision(r => r + 1); }
  function open(next: Action) { setAction(next); }
  function done() {
    if (action) onDone?.(action);
    setAction(null); refresh();
  }
  const dialog = action && <ActionDialog key={action.title + action.path} action={action}
    token={token} close={() => setAction(null)} done={done}/>;
  return { open, refresh, revision, dialog };
}