"use client";

import { useState, type FormEvent } from "react";
import { api } from "../../../shared/api/client";
import { ErrorNotice } from "../../../shared/ui/feedback";
import { Panel } from "../../../shared/ui/panel";
import { roleLabel, type Role } from "../../auth/domain";
import { userPaths } from "../api";
import type { User } from "../domain";

const roles: Role[] = ["RECRUITER", "TEAM_LEAD", "MANAGER"];

export function RoleEditor({ token, users, loading, initialUser, onSaved }: {
  token: string; users: User[]; loading: boolean; initialUser: User | null; onSaved: () => void;
}) {
  const [id, setId] = useState(initialUser?.userId || "");
  const [role, setRole] = useState<Role | "">("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const current = users.find(user => user.userId === id);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!current || !role || current.role === role) return;
    setBusy(true); setError(null);
    try {
      await api(userPaths.role(id), token, "PUT", { role });
      setId(""); setRole("");
      onSaved();
    } catch (err) { setError(err); }
    finally { setBusy(false); }
  }

  return <Panel title="Update user role" subtitle="Select a user and their new role.">
    <form className="role-editor" onSubmit={submit}>
      <label>Select user
        <select required disabled={loading} value={id} onChange={e => { setId(e.target.value); setRole(""); setError(null); }}>
          <option value="">{loading ? "Loading users…" : "Select a user"}</option>
          {users.map(user => <option key={user.userId} value={user.userId}>
            {user.email || "Account without email"} · {user.role ? roleLabel[user.role] : "No role"}
          </option>)}
        </select>
      </label>
      <label>New role
        <select required value={role} onChange={e => setRole(e.target.value as Role | "")}>
          <option value="">Select a role</option>
          {roles.map(value => <option key={value} value={value}>{roleLabel[value]}</option>)}
        </select>
      </label>
      <small className="muted">Active store or team assignments must be removed before changing a role.</small>
      {error !== null && <ErrorNotice error={error}/>}
      <div><button className="primary" disabled={busy || !current || !role || current.role === role}>
        {busy ? "Updating…" : "Update role"}
      </button></div>
    </form>
  </Panel>;
}