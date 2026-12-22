"use client";
import { useEffect, useState } from "react";
import { api } from "../api/client";

export function useResource<T>(path: string | null, token: string, revision: number) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(!!path);
  const [error, setError] = useState<unknown>(null);
  useEffect(() => {
    let alive = true;
    setData(null); setError(null);
    if (!path) { setLoading(false); return; }
    setLoading(true);
    api<T>(path, token).then(value => { if (alive) setData(value); })
      .catch(err => { if (alive) setError(err); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [path, token, revision]);
  return { data, loading, error };
}
export type Resource<T> = ReturnType<typeof useResource<T>>;