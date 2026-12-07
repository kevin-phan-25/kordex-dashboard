import { NextRequest } from "next/server";
import {
  deleteMediaAsset,
  localStorageEnabled,
  updateStudioDatabase,
} from "@/lib/studio/local-store";
import { requestWithinLimit, studioApiAccess, validSameOriginMutation } from "@/lib/studio/http";
import { mediaCategories } from "@/lib/studio/media-model";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { response } = await studioApiAccess();
  if (response) return response;
  if (!validSameOriginMutation(request))
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  if (!localStorageEnabled())
    return Response.json(
      { error: "Persistent media storage is not configured for this deployment." },
      { status: 503 },
    );
  if (!requestWithinLimit(request, 8_192))
    return Response.json({ error: "Invalid metadata request size." }, { status: 413 });
  try {
    const { id } = await context.params;
    const body = await request.json();
    const result = await updateStudioDatabase((database) => {
      const asset = database.assets.find((item) => item.id === id);
      if (!asset) return null;
      if (typeof body.alt !== "string" || body.alt.trim().length < 3 || body.alt.length > 500)
        throw new Error("Alternative text must be between 3 and 500 characters.");
      if (typeof body.description !== "string" || body.description.length > 2000)
        throw new Error("Description must be no more than 2,000 characters.");
      if (!mediaCategories.includes(body.category))
        throw new Error("Choose a supported image category.");
      asset.alt = body.alt.trim();
      asset.description = body.description.trim();
      asset.category = body.category;
      asset.modifiedAt = new Date().toISOString();
      asset.version += 1;
      return asset;
    });
    if (!result) return Response.json({ error: "Image not found." }, { status: 404 });
    return Response.json({ asset: result }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not update image metadata." },
      { status: 400 },
    );
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { response } = await studioApiAccess();
  if (response) return response;
  if (!validSameOriginMutation(request))
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  if (!localStorageEnabled())
    return Response.json(
      { error: "Persistent media storage is not configured for this deployment." },
      { status: 503 },
    );
  try {
    const { id } = await context.params;
    const deleted = await deleteMediaAsset(id);
    return deleted
      ? new Response(null, { status: 204 })
      : Response.json({ error: "Image not found." }, { status: 404 });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not delete image." },
      { status: 409 },
    );
  }
}
