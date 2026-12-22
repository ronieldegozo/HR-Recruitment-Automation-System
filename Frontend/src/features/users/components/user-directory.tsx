"use client";

import { useState, type ReactNode } from "react";
import type { Resource } from "../../../shared/hooks/use-resource";
import { State } from "../../../shared/ui/feedback";
import { Panel } from "../../../shared/ui/panel";
import type { Role } from "../../auth/domain";
import type { User } from "../domain";
import { UserTable } from "./user-table";

const directories: { role: Role; label: string }[] = [
  { role: "MANAGER", label: "Managers" },
  { role: "TEAM_LEAD", label: "Team Leads" },
  { role: "RECRUITER", label: "Recruiters" },
];

export function UserDirectory({ resource, actions }: { resource: Resource<User[]>; actions: (user: User) => ReactNode }) {
  const [role, setRole] = useState<Role>("MANAGER");
  return <Panel title="Account directory" subtitle="View and manage accounts by role.">
    <div className="directory-tabs" role="group" aria-label="Account role">
      {directories.map(item =>
        <button key={item.role} aria-pressed={role === item.role} onClick={() => setRole(item.role)}>{item.label}</button>)}
    </div>
    <State resource={resource}>{users => <UserTable users={users.filter(user => user.role === role)} actions={actions}/>}</State>
  </Panel>;
}