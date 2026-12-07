import Image from "next/image";
import type { ReactNode } from "react";
import { getStudioDatabase, localStorageEnabled } from "@/lib/studio/local-store";
import type { ImageSlotId } from "@/lib/studio/media-model";

export async function SiteMediaSlot({
  slot,
  className,
  fallback = null,
  priority = false,
  sizes,
  caption,
}: {
  slot: ImageSlotId;
  className?: string;
  fallback?: ReactNode;
  priority?: boolean;
  sizes?: string;
  caption?: string;
}) {
  if (!localStorageEnabled()) return fallback;
  let asset;
  try {
    const database = await getStudioDatabase();
    const assetId = database.publishedPlacements[slot]?.assetId;
    asset = database.assets.find((candidate) => candidate.id === assetId);
  } catch {
    return fallback;
  }
  if (!asset) return fallback;
  return (
    <figure className={`site-media-placement ${className || ""}`}>
      <Image
        src={`/api/media/${asset.id}`}
        width={asset.width}
        height={asset.height}
        sizes={sizes || "(max-width: 800px) 100vw, 50vw"}
        alt={asset.alt}
        unoptimized
        priority={priority}
      />
      <figcaption>{caption || publicCaption(asset.kind)}</figcaption>
    </figure>
  );
}

function publicCaption(
  kind: "product screenshot" | "illustrative preview" | "architecture illustration" | "brand art",
) {
  switch (kind) {
    case "product screenshot":
      return "Actual product screenshot supplied for marketing use.";
    case "illustrative preview":
      return "Illustrative product preview · sample data.";
    case "architecture illustration":
      return "Illustrative architecture diagram.";
    case "brand art":
      return "KORDEX brand artwork.";
  }
}
