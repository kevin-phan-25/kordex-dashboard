import { getStudioDatabase, getStoredVariant, localStorageEnabled } from "@/lib/studio/local-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!localStorageEnabled()) return new Response("Not found", { status: 404 });
  try {
    const { id } = await context.params;
    const database = await getStudioDatabase();
    const published = Object.values(database.publishedPlacements).some(
      (placement) => placement?.assetId === id,
    );
    const asset = database.assets.find((candidate) => candidate.id === id);
    if (!published || !asset) return new Response("Not found", { status: 404 });
    const { file } = await getStoredVariant(asset, "preview");
    return new Response(file, {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=3600, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
