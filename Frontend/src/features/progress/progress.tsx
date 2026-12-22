"use client";
import { Plus } from "lucide-react";
import type { Session } from "../auth/domain";
import type { Progress as Report } from "./domain";
import { progressPaths } from "./api";
import { ProgressTable } from "./components/progress-table";
import { useResource } from "../../shared/hooks/use-resource";
import { useActions } from "../../shared/hooks/use-actions";
import { Panel, Button } from "../../shared/ui/panel";
import { State } from "../../shared/ui/feedback";
import { PageHeading } from "../../shared/ui/page-heading";

export default function Progress({ session }: { session: Session }) {
  const actions = useActions(session.accessToken);
  const reports = useResource<Report[]>(progressPaths.mine, session.accessToken, actions.revision);
  function report() {
    actions.open({ title: "Save progress report", method: "PUT", path: "/recruiter/progress/{periodStart}", fields: [
      { name: "periodStart", label: "Period start", type: "date", required: true },
      { name: "periodEnd", label: "Period end", type: "date", required: true },
      { name: "candidatesReviewed", label: "Candidates reviewed", type: "number", required: true },
      { name: "candidatesContacted", label: "Candidates contacted", type: "number", required: true },
      { name: "interviewsScheduled", label: "Interviews scheduled", type: "number", required: true },
      { name: "notes", label: "Notes" },
    ] });
  }
  return <>
    <PageHeading title="My progress" subtitle="Review your self-reported activity." refresh={actions.refresh}/>
    <Panel title="Progress reports" subtitle="Self-reported activity for your assigned team." action={<Button onClick={report}><Plus size={17}/> Report</Button>}>
      <State resource={reports}>{rows => <ProgressTable rows={rows}/>}</State>
    </Panel>
    {actions.dialog}
  </>;
}