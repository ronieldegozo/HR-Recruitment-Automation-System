import { api } from "../../shared/api/client";
import type { Session } from "./domain";
export function signIn(email: string, password: string) {
  return api<Omit<Session, "expiresAt">>("/auth/login", undefined, "POST", { email, password });
}