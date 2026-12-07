import type { NextRequest } from "next/server";
import { getStudioAccess } from "./authz";

const uploadWindowMs = 60 * 60 * 1000;
const uploadLimitPerWindow = 30;
const uploadAttempts = new Map<string, { startedAt: number; count: number }>();

export async function studioApiAccess() {
  const access = await getStudioAccess();
  if (access.allowed) return { access, response: null } as const;
  const status =
    access.reason === "unconfigured" ? 503 : access.reason === "unauthenticated" ? 401 : 403;
  const message =
    access.reason === "unconfigured"
      ? "Website Studio owner authentication is not configured."
      : access.reason === "unauthenticated"
        ? "Sign in with the configured owner account."
        : "This account is not authorized to manage the website.";
  return { access, response: Response.json({ error: message }, { status }) } as const;
}

export function validSameOriginMutation(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const incoming = new URL(origin);
    const requestOrigin = new URL(request.url).origin;
    if (incoming.origin !== requestOrigin) return false;
    if (
      process.env.NODE_ENV === "development" &&
      ["localhost", "127.0.0.1"].includes(incoming.hostname)
    )
      return true;
    const allowedOrigin = process.env.AUTH_URL || process.env.NEXT_PUBLIC_SITE_URL;
    return Boolean(allowedOrigin && incoming.origin === new URL(allowedOrigin).origin);
  } catch {
    return false;
  }
}

export function requestWithinLimit(request: NextRequest, maxBytes: number) {
  const contentLength = Number(request.headers.get("content-length"));
  return Number.isFinite(contentLength) && contentLength > 0 && contentLength <= maxBytes;
}

export function studioUploadRateLimited(ownerLogin: string) {
  const now = Date.now();
  const current = uploadAttempts.get(ownerLogin);
  if (!current || now - current.startedAt >= uploadWindowMs) {
    uploadAttempts.set(ownerLogin, { startedAt: now, count: 1 });
    return false;
  }
  if (current.count >= uploadLimitPerWindow) return true;
  current.count += 1;
  return false;
}
