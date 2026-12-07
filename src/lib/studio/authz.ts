import { auth } from "@/auth";

export type StudioAccess =
  | { allowed: true; login: string }
  | { allowed: false; reason: "unconfigured" | "unauthenticated" | "unauthorized" };

export function isStudioAuthConfigured() {
  return Boolean(
    process.env.AUTH_SECRET?.trim() &&
    process.env.AUTH_GITHUB_ID?.trim() &&
    process.env.AUTH_GITHUB_SECRET?.trim() &&
    process.env.STUDIO_OWNER_GITHUB_LOGIN?.trim(),
  );
}

export async function getStudioAccess(): Promise<StudioAccess> {
  if (!isStudioAuthConfigured()) return { allowed: false, reason: "unconfigured" };
  const session = await auth();
  const login = session?.user?.githubLogin?.toLowerCase();
  const owner = process.env.STUDIO_OWNER_GITHUB_LOGIN?.trim().toLowerCase();
  if (!login) return { allowed: false, reason: "unauthenticated" };
  if (login !== owner) return { allowed: false, reason: "unauthorized" };
  return { allowed: true, login };
}
