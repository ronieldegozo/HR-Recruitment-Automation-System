"use client";
import { useState } from "react";
import { ChevronRight, ArrowRight } from "lucide-react";
import type { Session } from "../auth/domain";
import type { User } from "../users/domain";
import type { Progress } from "../progress/domain";
import { userPaths } from "../users/api";
import { organizationPaths } from "../organization/api";
import { progressPaths } from "../progress/api";
import { UserTable } from "../users/components/user-table";
import { ProgressTable } from "../progress/components/progress-table";
import { useResource } from "../../shared/hooks/use-resource";
import { Panel } from "../../shared/ui/panel";
import { State } from "../../shared/ui/feedback";
import { PageHeading } from "../../shared/ui/page-heading";
import type { Section } from "../workspace/navigation";

export default function Recruiters({ session, navigate }: { session: Session; navigate: (s: Section) => void }) {
  const [revision, setRevision] = useState(0);
  const [selected, setSelected] = useState("");
  const manager = session.role === "MANAGER";
  const lead = session.role === "TEAM_LEAD";
  const rows = useResource<User[]>(manager ? organizationPaths.availableRecruiters : lead ? organizationPaths.teamLeadRecruiters : userPaths.recruiters, session.accessToken, revision);
  const progress = useResource<Progress[]>(lead && selected ? progressPaths.byRecruiter(selected) : null, session.accessToken, revision);
  return <>
    <PageHeading title="Recruiters" subtitle="Review recruiter accounts available to your role." refresh={() => setRevision(r => r + 1)}/>
    <Panel title={manager ? "Available recruiters" : "Recruiter directory"} subtitle={manager ? "Recruiters without an active Team Lead assignment." : undefined}>
      <State resource={rows}>{users => <UserTable users={users} actions={lead ? u => <button className="small-button" onClick={() => setSelected(u.userId)}>View progress <ChevronRight size={15}/></button> : undefined}/>}</State>
    </Panel>
    {lead && selected && <Panel title="Recruiter progress" subtitle={selected}><State resource={progress}>{reports => <ProgressTable rows={reports}/>}</State></Panel>}
    {manager && <div className="info-note">To see assigned recruiters, select a store and Team Lead. <button onClick={() => navigate("stores")}>Open stores <ArrowRight size={14}/></button></div>}
  </>;
}