export type ErrorMessage = { id: number; message: string; status: number };

const empty: ErrorMessage[] = [];
let errors: ErrorMessage[] = empty;
let nextId = 0;
const listeners = new Set<() => void>();

export function subscribeErrors(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function getErrors() { return errors; }
export function getServerErrors() { return empty; }

export function publishError(message: string, status: number) {
  if (typeof window === "undefined" || errors.some(error => error.message === message && error.status === status)) return;
  errors = [...errors, { id: ++nextId, message, status }];
  listeners.forEach(listener => listener());
}

export function dismissError(id: number) {
  errors = errors.filter(error => error.id !== id);
  listeners.forEach(listener => listener());
}
