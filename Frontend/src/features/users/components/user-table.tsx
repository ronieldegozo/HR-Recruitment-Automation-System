import type { ReactNode } from "react";
import { UserRound } from "lucide-react";
import { roleLabel } from "../../auth/domain";
import type { User } from "../domain";
import { Empty } from "../../../shared/ui/feedback";

export function UserTable({ users, actions }: { users: User[]; actions?: (u: User) => ReactNode }) {
  if (!users.length) return <Empty/>;
  return <div className="table-scroll"><table><thead><tr><th>Account</th><th>Role</th>{actions && <th>Actions</th>}</tr></thead>
    <tbody>{users.map(u => <tr key={u.userId}><td><div className="person-cell"><span className="mini-avatar"><UserRound size={17}/></span><div><strong>{u.email || "Account"}</strong><small>{u.userId}</small></div></div></td>
      <td><span className="pill">{u.role ? roleLabel[u.role] || u.role : "No role"}</span></td>{actions && <td><div className="row-actions">{actions(u)}</div></td>}</tr>)}</tbody></table></div>;
}