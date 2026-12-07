import { NextRequest } from "next/server";
import { mediaCategories } from "@/lib/studio/media-model";
import {
  createMediaAsset,
  getStudioDatabase,
  localStorageEnabled,
  MAX_UPLOAD_BYTES,
} from "@/lib/studio/local-store";
import {
  requestWithinLimit,
  studioApiAccess,
  studioUploadRateLimited,
  validSameOriginMutation,
} from "@/lib/studio/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxRequestBytes = MAX_UPLOAD_BYTES + 64 * 1024;
const kinds = [
  "product screenshot",
  "illustrative preview",
  "architecture illustration",
  "brand art",
] as const;

export async function GET() {
  const { response } = await studioApiAccess();
  if (response) return response;
  if (!localStorageEnabled())
    return Response.json(
      { error: "Persistent media storage is not configured for this deployment." },
      { status: 503 },
    );
  try {
    return Response.json(await getStudioDatabase(), {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return Response.json(
      { error: "Could not read Website Studio media metadata." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const { access, response } = await studioApiAccess();
  if (response) return response;
  if (!validSameOriginMutation(request))
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  if (!localStorageEnabled())
    return Response.json(
      { error: "Persistent media storage is not configured for this deployment." },
      { status: 503 },
    );
  if (!requestWithinLimit(request, maxRequestBytes))
    return Response.json(
      {
        error:
          "Upload request is missing a valid content length or exceeds the configured image limit.",
      },
      { status: 413 },
    );
  if (studioUploadRateLimited(access.login))
    return Response.json(
      { error: "Upload limit reached. Try again after the current hourly window." },
      { status: 429 },
    );

  try {
    const form = await request.formData();
    const file = form.get("file");
    const category = form.get("category");
    const kind = form.get("kind");
    if (!(file instanceof File))
      return Response.json({ error: "Choose an image file to upload." }, { status: 400 });
    if (file.size > MAX_UPLOAD_BYTES)
      return Response.json(
        {
          error: `Choose an image no larger than ${Math.round(MAX_UPLOAD_BYTES / 1024 / 1024)} MB.`,
        },
        { status: 413 },
      );
    if (
      typeof category !== "string" ||
      !mediaCategories.includes(category as (typeof mediaCategories)[number])
    )
      return Response.json({ error: "Choose a supported image category." }, { status: 400 });
    if (typeof kind !== "string" || !kinds.includes(kind as (typeof kinds)[number]))
      return Response.json({ error: "Choose a supported image type." }, { status: 400 });
    const alt = form.get("alt");
    const description = form.get("description");
    if (typeof alt !== "string" || alt.trim().length < 3 || alt.length > 500)
      return Response.json(
        { error: "Alternative text must be between 3 and 500 characters." },
        { status: 400 },
      );
    if (typeof description !== "string" || description.length > 2000)
      return Response.json(
        { error: "Description must be no more than 2,000 characters." },
        { status: 400 },
      );
    const bytes = Buffer.from(await file.arrayBuffer());
    const asset = await createMediaAsset({
      bytes,
      filename: file.name,
      alt,
      description,
      category: category as (typeof mediaCategories)[number],
      kind: kind as (typeof kinds)[number],
      ownerLogin: access.login,
    });
    return Response.json(
      { asset },
      { status: 201, headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Image upload failed.";
    const status =
      /no larger|megapixel|dimensions|only PNG|invalid image|unsupported|input buffer|corrupt|vips/i.test(
        message,
      )
        ? 400
        : 500;
    return Response.json({ error: message }, { status });
  }
}
