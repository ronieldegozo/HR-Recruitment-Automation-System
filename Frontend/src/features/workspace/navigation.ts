import { CircleUserRound, ClipboardList, LayoutDashboard, Store as StoreIcon, Users } from "lucide-react";
import type { Role } from "../auth/domain";

export type Section = "overview" | "users" | "stores" | "recruiters" | "progress";
export const navigation: Record<Role, Section[]> = {
  SUPER_ADMIN: ["overview", "users", "recruiters"],
  MANAGER: ["overview", "stores", "recruiters"],
  TEAM_LEAD: ["overview", "stores", "recruiters"],
  RECRUITER: ["overview", "progress"],
};
export const items = {
  overview: { label: "Overview", icon: LayoutDashboard },
  users: { label: "User management", icon: CircleUserRound },
  stores: { label: "Stores & teams", icon: StoreIcon },
  recruiters: { label: "Recruiters", icon: Users },
  progress: { label: "My progress", icon: ClipboardList },
};