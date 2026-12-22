let visible = false;
let timer: number | undefined;
const listeners = new Set<() => void>();

export function subscribeSuccess(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export function getSuccess() { return visible; }
export function getServerSuccess() { return false; }

export function publishSuccess() {
  if (typeof window === "undefined") return;
  if (timer !== undefined) window.clearTimeout(timer);
  visible = true;
  listeners.forEach(listener => listener());
  timer = window.setTimeout(() => {
    visible = false;
    timer = undefined;
    listeners.forEach(listener => listener());
  }, 10000);
}
