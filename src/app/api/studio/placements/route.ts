import { NextRequest } from "next/server";
import { imageSlots } from "@/lib/studio/media-model";
import {
  assignDraftPlacement,
  getStudioDatabase,
  localStorageEnabled,
} from "@/lib/studio/local-store";
import { requestWithinLimit, studioApiAccess, validSameOriginMutation } from "@/lib/studio/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const { response } = await studioApiAccess();
  if (response) return response;
  if (!localStorageEnabled())
    return Response.json({ error: "Persistent media storage is not configured." }, { status: 503 });
  try {
    return Response.json(await getStudioDatabase(), {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return Response.json({ error: "Could not read image placements." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const { response } = await studioApiAccess();
  if (response) return response;
  if (!validSameOriginMutation(request))
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  if (!localStorageEnabled())
    return Response.json({ error: "Persistent media storage is not configured." }, { status: 503 });
  if (!requestWithinLimit(request, 8_192))
    return Response.json({ error: "Invalid placement request size." }, { status: 413 });
  try {
    const body = await request.json();
    if (!imageSlots.some((slot) => slot.id === body.slot))
      return Response.json(
        { error: "Choose an available website image location." },
        { status: 400 },
      );
    if (body.assetId !== null && typeof body.assetId !== "string")
      return Response.json({ error: "Image selection is invalid." }, { status: 400 });
    await assignDraftPlacement(body.slot, body.assetId);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not save draft placement." },
      { status: 400 },
    );
  }
}
