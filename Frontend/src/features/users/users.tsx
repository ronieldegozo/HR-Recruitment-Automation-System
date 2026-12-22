"use client";

import { useRef, useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import type { Session } from "../auth/domain";
import { roleLabel } from "../auth/domain";
import type { User } from "./domain";
import { userPaths } from "./api";
import { UserDirectory } from "./components/user-directory";
import { RoleEditor } from "./components/role-editor";
import { useActions } from "../../shared/hooks/use-actions";
import { useResource } from "../../shared/hooks/use-resource";
import { ErrorNotice } from "../../shared/ui/feedback";
import { Panel, Button } from "../../shared/ui/panel";
import { PageHeading } from "../../shared/ui/page-heading";
import type { Field } from "../../shared/ui/action-dialog";

const roleField: Field = { name: "role", label: "Role", type: "select", required: true, options: [
  { value: "RECRUITER", label: "Recruiter" }, { value: "MANAGER", label: "Manager" }, { value: "TEAM_LEAD", label: "Team Lead" },
] };

export default function Users({ session }: { session: Session }) {
  const [deleteId, setDeleteId] = useState("");
  const actions = useActions(session.accessToken, () => setDeleteId(""));
  const accounts = useResource<User[]>(userPaths.all, session.accessToken, actions.revision);
  const users = (accounts.data || []).filter(user => user.userId.toLowerCase() !== session.userId.toLowerCase());
  const [selection, setSelection] = useState<{ user: User; version: number } | null>(null);
  const editor = useRef<HTMLDivElement>(null);

  function create() {
    actions.open({ title: "Create user", method: "POST", path: userPaths.create, initial: { role: "RECRUITER" }, fields: [
      { name: "email", label: "Email address", type: "email", required: true },
      { name: "password", label: "Temporary password", type: "password", minLength: 12, required: true }, roleField,
    ] });
  }
  function selectRole(user: User) {
    setSelection(previous => ({ user, version: (previous?.version || 0) + 1 }));
    editor.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function remove(user: User) {
    if (user.userId.toLowerCase() === session.userId.toLowerCase()) return;
    actions.open({ title: "Delete user account", method: "DELETE", path: "/admin/users/{userId}", danger: true,
      initial: { userId: user.userId },
      description: "Permanently delete " + (user.email || "this account") + "? This cannot be undone." });
  }
  return <>
    <PageHeading title="User management" subtitle="Manage workspace accounts and roles." refresh={actions.refresh}/>
    {accounts.error !== null && <ErrorNotice error={accounts.error}/>}
    <div className="user-management-cards">
      <Panel title="Create user" subtitle="Add a workspace account.">
        <div className="management-card-body"><Button onClick={create}><Plus size={17}/> Create user</Button></div>
      </Panel>
      <div ref={editor}><RoleEditor key={selection?.version || 0} token={session.accessToken} users={users}
        loading={accounts.loading} initialUser={selection?.user || null} onSaved={actions.refresh}/></div>
      <Panel title="Delete user" subtitle="Select an account to delete.">
        <div className="management-card-body role-editor"><label>Select user
          <select value={deleteId} disabled={accounts.loading} onChange={e => setDeleteId(e.target.value)}>
            <option value="">{accounts.loading ? "Loading users…" : "Select a user"}</option>
            {users.map(user => <option key={user.userId} value={user.userId}>
              {user.email || "Account without email"} · {user.role ? roleLabel[user.role] : "No role"}
            </option>)}
          </select>
        </label>
        <div><button className="secondary danger-text" disabled={!users.some(user => user.userId === deleteId)}
          onClick={() => { const user = users.find(item => item.userId === deleteId); if (user) remove(user); }}>Delete user</button></div></div>
      </Panel>
    </div>
    <UserDirectory resource={accounts} actions={u => <>
      <button className="small-button" onClick={() => selectRole(u)}><Edit3 size={15}/> Role</button>
      <button className="small-button danger-text" onClick={() => remove(u)}><Trash2 size={15}/> Delete</button>
    </>}/>
    {actions.dialog}
  </>;
}