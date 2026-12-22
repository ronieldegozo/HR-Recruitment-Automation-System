"use client";
import type { ReactNode } from "react";
import { FolderKanban } from "lucide-react";
import { ApiError } from "../api/client";
import type { Resource } from "../hooks/use-resource";

export function ErrorNotice({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : String(error || "Request failed.");
  return <div className="alert error" role="alert">{message}
    {process.env.NODE_ENV === "development" && error instanceof ApiError &&
      <details><summary>Request details</summary><code>{error.method} {error.path} · {error.status || "network error"}</code>
      {error.requestId && <div>Request ID · {error.requestId}</div>}</details>}
  </div>;
}

export function State<T>({ resource, children }: { resource: Resource<T>; children: (data: T) => ReactNode }) {
  if (resource.loading) return <div className="state"><span className="spinner"/> Loading data…</div>;
  if (resource.error) return <ErrorNotice error={resource.error}/>;
  if (resource.data === null) return <div className="state">No data available.</div>;
  return <>{children(resource.data)}</>;
}
export function Empty({ text = "No records found yet." }: { text?: string }) {
  return <div className="empty"><span className="empty-icon"><FolderKanban size={23}/></span><strong>{text}</strong><small>Records will appear here when available.</small></div>;
}