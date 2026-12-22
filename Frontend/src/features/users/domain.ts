import type { Role } from "../auth/domain";
export type User = { userId: string; email: string | null; role: Role | null; assignedAt?: string };