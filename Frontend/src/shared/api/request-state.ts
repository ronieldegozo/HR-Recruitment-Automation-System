// Tracks concurrent browser API requests without storing request data.
let pending = 0;
const listeners = new Set<() => void>();

export function subscribeRequests(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function getPendingRequests() { return pending; }
export function getServerPendingRequests() { return 0; }

export function beginRequest() {
  pending += 1;
  listeners.forEach(listener => listener());
  let finished = false;
  return () => {
    if (finished) return;
    finished = true;
    pending -= 1;
    listeners.forEach(listener => listener());
  };
}