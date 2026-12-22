import { RefreshCw } from "lucide-react";
export function PageHeading({ title, subtitle, refresh }: { title: string; subtitle: string; refresh: () => void }) {
  return <div className="page-heading"><div><div className="eyebrow">RECRUITMENT WORKSPACE</div>
    <h1>{title}</h1><p>{subtitle}</p></div><button className="secondary" onClick={refresh}><RefreshCw size={16}/> Refresh</button></div>;
}