import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const requestId = randomUUID();
  const { path } = await context.params;
  const headers = { "Cache-Control": "no-store", "X-Request-ID": requestId };
  if (path[0] !== "api" || path[1] !== "v1" || path.some(part => part === "." || part === "..")) {
    return NextResponse.json({ message: "Not found" }, { status: 404, headers });
  }
  const base = (process.env.API_BASE_URL || "https://hr-recruitment-automation-system.onrender.com").replace(/\/$/, "");
  const upstreamHeaders = new Headers({ Accept: "application/json", "X-Request-ID": requestId });
  const authorization = request.headers.get("authorization");
  if (authorization) upstreamHeaders.set("Authorization", authorization);
  const contentType = request.headers.get("content-type");
  if (contentType) upstreamHeaders.set("Content-Type", contentType);
  try {
    const response = await fetch(base + "/" + path.map(encodeURIComponent).join("/") + request.nextUrl.search, {
      method: request.method, headers: upstreamHeaders,
      body: request.method === "GET" ? undefined : await request.text(),
      cache: "no-store", signal: AbortSignal.timeout(30000),
    });
    if (!response.ok && process.env.NODE_ENV === "development") {
      console.warn("[backend]", request.method, "status=" + response.status, "requestId=" + requestId);
    }
    const contentType = response.headers.get("content-type") || "";
    if (!response.ok && contentType.toLowerCase().includes("text/html")) {
      const message = response.status === 404
        ? "The backend route was not found. Check the backend version and API_BASE_URL."
        : "The backend returned an unexpected response.";
      return NextResponse.json({ message }, { status: response.status, headers });
    }
    return new NextResponse(response.status === 204 ? null : await response.text(), {
      status: response.status,
      headers: { ...headers, "Content-Type": response.headers.get("content-type") || "application/json" },
    });
  } catch {
    if (process.env.NODE_ENV === "development") console.warn("[backend] connection failed requestId=" + requestId);
    return NextResponse.json({ message: "Cannot reach the backend. Check API_BASE_URL and backend availability." }, { status: 502, headers });
  }
}