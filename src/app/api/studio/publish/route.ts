import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { localStorageEnabled, publishDraftPlacements } from "@/lib/studio/local-store";
import { requestWithinLimit, studioApiAccess, validSameOriginMutation } from "@/lib/studio/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const { access, response } = await studioApiAccess();
  if (response) return response;
  if (!validSameOriginMutation(request))
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  if (!localStorageEnabled())
    return Response.json(
      { error: "A durable production storage provider is required before publishing." },
      { status: 503 },
    );
  if (!requestWithinLimit(request, 8_192))
    return Response.json({ error: "Invalid publication request." }, { status: 413 });
  try {
    const body = await request.json();
    if (body.confirm !== true)
      return Response.json(
        { error: "Confirm the publication before continuing." },
        { status: 400 },
      );
    const changed = await publishDraftPlacements(access.login);
    for (const route of ["/", "/about", "/editions", "/security", "/deploy", "/product-tour"])
      revalidatePath(route);
    return Response.json(
      { published: changed, deployment: "local preview only" },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Publication did not complete." },
      { status: 409 },
    );
  }
}
