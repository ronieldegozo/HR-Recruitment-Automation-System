import type { Progress } from "../domain";
import { Empty } from "../../../shared/ui/feedback";

export function ProgressTable({ rows }: { rows: Progress[] }) {
  if (!rows.length) return <Empty text="No progress reports yet"/>;
  return <div className="table-scroll"><table><thead><tr><th>Period</th><th>Reviewed</th><th>Contacted</th><th>Interviews</th><th>Notes</th></tr></thead><tbody>{rows.map(r => <tr key={r.reportId}><td>{r.periodStart} – {r.periodEnd}</td><td>{r.candidatesReviewed}</td><td>{r.candidatesContacted}</td><td>{r.interviewsScheduled}</td><td>{r.notes || "—"}</td></tr>)}</tbody></table></div>;
}