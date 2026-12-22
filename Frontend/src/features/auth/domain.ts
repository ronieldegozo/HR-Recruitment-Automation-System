export type Role = "SUPER_ADMIN" | "MANAGER" | "TEAM_LEAD" | "RECRUITER";
export type Session = {
  accessToken: string; expiresIn: number; userId: string; email: string; role: Role; expiresAt: number;
};
export const roleLabel: Record<Role, string> = {
  SUPER_ADMIN: "Super Admin", MANAGER: "Manager", TEAM_LEAD: "Team Lead", RECRUITER: "Recruiter",
};