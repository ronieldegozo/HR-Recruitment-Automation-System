"use client";
import { ArrowRight, Building2, ClipboardList, ShieldCheck, Store as StoreIcon, Users } from "lucide-react";
import { useState } from "react";
import { roleLabel, type Session } from "../auth/domain";
import type { User } from "../users/domain";
import type { Store } from "../organization/domain";
import type { Progress } from "../progress/domain";
import { userPaths } from "../users/api";
import { organizationPaths } from "../organization/api";
import { progressPaths } from "../progress/api";
import { useResource } from "../../shared/hooks/use-resource";
import { PageHeading } from "../../shared/ui/page-heading";
import { Panel } from "../../shared/ui/panel";
import { items, navigation, type Section } from "../workspace/navigation";

export default function Overview({ session, navigate }: { session: Session; navigate: (s: Section) => void }) {
  const [revision, setRevision] = useState(0);
  const role = session.role;
  const stores = useResource<Store[]>(role === "MANAGER" ? organizationPaths.stores : role === "TEAM_LEAD" ? organizationPaths.teamLeadStores : null, session.accessToken, revision);
  const recruiters = useResource<User[]>(role === "SUPER_ADMIN" ? userPaths.recruiters : role === "MANAGER" ? organizationPaths.availableRecruiters : role === "TEAM_LEAD" ? organizationPaths.teamLeadRecruiters : null, session.accessToken, revision);
  const progress = useResource<Progress[]>(role === "RECRUITER" ? progressPaths.mine : null, session.accessToken, revision);
  const tools = navigation[role].filter(s => s !== "overview");
  return <>
    <PageHeading title="Workspace overview" subtitle={"Your " + roleLabel[role] + " workspace at a glance."} refresh={() => setRevision(r => r + 1)}/>
    <div className="welcome-banner"><div><span className="banner-label"><span/> ACTIVE WORKSPACE</span>
      <h2>Welcome to RecruitFlow</h2><p>Keep your recruitment operations organized in one workspace.</p></div>
      <div className="banner-art"><Building2 size={64} strokeWidth={1.3}/></div></div>
    <div className="stat-grid">
      <div className="stat"><span className="stat-icon purple"><ShieldCheck size={21}/></span><small>Access level</small><strong>{roleLabel[role]}</strong><span className="stat-caption">Signed-in role</span></div>
      {(role === "MANAGER" || role === "TEAM_LEAD") && <div className="stat"><span className="stat-icon blue"><StoreIcon size={21}/></span><small>Stores</small><strong>{stores.loading ? "…" : stores.error ? "Unavailable" : stores.data?.length ?? 0}</strong><span className="stat-caption">Active assignments</span></div>}
      {role !== "RECRUITER" && <div className="stat"><span className="stat-icon green"><Users size={21}/></span><small>{role === "MANAGER" ? "Available recruiters" : "Recruiters"}</small><strong>{recruiters.loading ? "…" : recruiters.error ? "Unavailable" : recruiters.data?.length ?? 0}</strong><span className="stat-caption">Current API results</span></div>}
      {role === "RECRUITER" && <div className="stat"><span className="stat-icon blue"><ClipboardList size={21}/></span><small>Progress reports</small><strong>{progress.loading ? "…" : progress.error ? "Unavailable" : progress.data?.length ?? 0}</strong><span className="stat-caption">Submitted reports</span></div>}
    </div>
    <Panel title="Workspace tools" subtitle="Open a tool available to your role."><div className="tool-grid">
      {tools.map(s => { const Icon = items[s].icon; return <button className="tool-card" key={s} onClick={() => navigate(s)}>
        <span className="stat-icon purple"><Icon size={19}/></span><strong>{items[s].label}</strong><ArrowRight size={18}/></button>; })}
    </div></Panel>
  </>;
}