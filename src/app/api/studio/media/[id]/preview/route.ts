import { NextRequest } from "next/server";
import { getStudioDatabase, getStoredVariant, localStorageEnabled } from "@/lib/studio/local-store";
import { studioApiAccess } from "@/lib/studio/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { response } = await studioApiAccess();
  if (response) return response;
  if (!localStorageEnabled())
    return Response.json({ error: "Persistent media storage is not configured." }, { status: 503 });
  try {
    const { id } = await context.params;
    const variant =
      request.nextUrl.searchParams.get("variant") === "thumbnail" ? "thumbnail" : "preview";
    const database = await getStudioDatabase();
    const asset = database.assets.find((candidate) => candidate.id === id);
    if (!asset) return Response.json({ error: "Image not found." }, { status: 404 });
    const { file } = await getStoredVariant(asset, variant);
    return new Response(file, {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return Response.json({ error: "Image preview is unavailable." }, { status: 404 });
  }
}
