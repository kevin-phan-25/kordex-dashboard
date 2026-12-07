import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { ImageSlotId, MediaAsset, MediaCategory, StudioDatabase } from "./media-model";

function boundedSetting(name: string, fallback: number, min: number, max: number) {
  const value = Number(process.env[name]);
  return Number.isSafeInteger(value) && value >= min && value <= max ? value : fallback;
}

export const MAX_UPLOAD_BYTES = boundedSetting("STUDIO_MAX_UPLOAD_MB", 10, 1, 25) * 1024 * 1024;
export const MAX_IMAGE_PIXELS = boundedSetting(
  "STUDIO_MAX_IMAGE_PIXELS",
  30_000_000,
  1_000_000,
  50_000_000,
);
export const MAX_IMAGE_EDGE = boundedSetting("STUDIO_MAX_IMAGE_EDGE", 12_000, 1_000, 16_000);

let mutationQueue = Promise.resolve();

const emptyStudioDatabase: StudioDatabase = {
  schemaVersion: 1,
  revision: 0,
  assets: [],
  draftPlacements: {},
  publishedPlacements: {},
  history: [],
};

export function localStorageEnabled() {
  return process.env.NODE_ENV !== "production" && !process.env.VERCEL;
}

export function localStorageRoot() {
  if (!localStorageEnabled()) throw new Error("Local media storage is disabled in production.");
  return path.join(process.cwd(), ".website-studio");
}

async function readDatabase(): Promise<StudioDatabase> {
  const root = localStorageRoot();
  await mkdir(root, { recursive: true, mode: 0o700 });
  try {
    const parsed = JSON.parse(
      await readFile(path.join(root, "metadata.json"), "utf8"),
    ) as StudioDatabase;
    if (parsed.schemaVersion !== 1 || !Array.isArray(parsed.assets))
      throw new Error("Website Studio media metadata has an unsupported format.");
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return structuredClone(emptyStudioDatabase);
  }
}

async function writeDatabase(database: StudioDatabase) {
  const root = localStorageRoot();
  await mkdir(root, { recursive: true, mode: 0o700 });
  const temp = path.join(root, `.metadata-${randomUUID()}.tmp`);
  await writeFile(temp, JSON.stringify(database, null, 2), { mode: 0o600, flag: "wx" });
  await rename(temp, path.join(root, "metadata.json"));
}

export async function getStudioDatabase() {
  return readDatabase();
}

export async function getPublishedMediaAsset(slot: ImageSlotId) {
  if (!localStorageEnabled()) return null;
  try {
    const database = await readDatabase();
    const assetId = database.publishedPlacements[slot]?.assetId;
    return database.assets.find((asset) => asset.id === assetId) ?? null;
  } catch {
    return null;
  }
}

export async function updateStudioDatabase<T>(
  mutate: (database: StudioDatabase) => T | Promise<T>,
) {
  const operation = mutationQueue.then(async () => {
    const database = await readDatabase();
    const result = await mutate(database);
    database.revision += 1;
    await writeDatabase(database);
    return result;
  });
  mutationQueue = operation.then(
    () => undefined,
    () => undefined,
  );
  return operation;
}

export async function inspectImage(bytes: Buffer) {
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_UPLOAD_BYTES)
    throw new Error(
      `Choose an image no larger than ${Math.round(MAX_UPLOAD_BYTES / 1024 / 1024)} MB.`,
    );
  const image = sharp(bytes, {
    limitInputPixels: MAX_IMAGE_PIXELS,
    sequentialRead: true,
    failOn: "error",
  });
  const metadata = await image.metadata();
  if (!metadata.format || !["png", "jpeg", "webp", "avif"].includes(metadata.format))
    throw new Error("Only PNG, JPEG, WebP, and AVIF images are accepted. SVG is not supported.");
  if (
    !metadata.width ||
    !metadata.height ||
    metadata.width > MAX_IMAGE_EDGE ||
    metadata.height > MAX_IMAGE_EDGE
  )
    throw new Error(
      `Image dimensions must be no larger than ${MAX_IMAGE_EDGE} by ${MAX_IMAGE_EDGE} pixels.`,
    );
  if (metadata.width * metadata.height > MAX_IMAGE_PIXELS)
    throw new Error(
      `This image exceeds the ${Math.round(MAX_IMAGE_PIXELS / 1_000_000)} megapixel safety limit.`,
    );
  const format = metadata.format as "png" | "jpeg" | "webp" | "avif";
  const contentTypes: Record<typeof format, MediaAsset["contentType"]> = {
    png: "image/png",
    jpeg: "image/jpeg",
    webp: "image/webp",
    avif: "image/avif",
  };
  return {
    width: metadata.width,
    height: metadata.height,
    contentType: contentTypes[format],
    format,
  };
}

function safeFilename(filename: string) {
  const base = path
    .basename(filename)
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim();
  return base.slice(0, 160) || "uploaded-image";
}

export async function createMediaAsset(input: {
  bytes: Buffer;
  filename: string;
  alt: string;
  description: string;
  category: MediaCategory;
  kind: MediaAsset["kind"];
  ownerLogin: string;
}) {
  const inspected = await inspectImage(input.bytes);
  const id = randomUUID();
  const root = localStorageRoot();
  const assetDirectory = path.join(root, "assets", id);
  await mkdir(assetDirectory, { recursive: true, mode: 0o700 });
  const originalPath = path.join(assetDirectory, "original");
  const previewPath = path.join(assetDirectory, "preview.webp");
  const thumbnailPath = path.join(assetDirectory, "thumbnail.webp");
  try {
    await writeFile(originalPath, input.bytes, { flag: "wx", mode: 0o600 });
    const still = sharp(input.bytes, { limitInputPixels: MAX_IMAGE_PIXELS, failOn: "error" });
    await still
      .clone()
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(previewPath);
    await still
      .clone()
      .resize({ width: 480, height: 480, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(thumbnailPath);
    const now = new Date().toISOString();
    const asset: MediaAsset = {
      id,
      filename: safeFilename(input.filename),
      contentType: inspected.contentType,
      width: inspected.width,
      height: inspected.height,
      fileSize: input.bytes.byteLength,
      checksumSha256: createHash("sha256").update(input.bytes).digest("hex"),
      alt: input.alt.trim().slice(0, 500),
      description: input.description.trim().slice(0, 2000),
      category: input.category,
      createdAt: now,
      modifiedAt: now,
      version: 1,
      publicationState: "draft",
      kind: input.kind,
      uploadedBy: input.ownerLogin,
      storageKey: `assets/${id}`,
    };
    await updateStudioDatabase((database) => {
      database.assets.unshift(asset);
    });
    return asset;
  } catch (error) {
    await rm(assetDirectory, { recursive: true, force: true });
    throw error;
  }
}

export async function getStoredVariant(
  asset: MediaAsset,
  variant: "preview" | "thumbnail" | "original",
) {
  const root = localStorageRoot();
  const target = path.resolve(
    root,
    asset.storageKey,
    variant === "original" ? "original" : `${variant}.webp`,
  );
  const assetRoot = path.resolve(root, asset.storageKey) + path.sep;
  if (!target.startsWith(assetRoot)) throw new Error("Invalid media storage key.");
  const file = await readFile(/* turbopackIgnore: true */ target);
  const details = await stat(/* turbopackIgnore: true */ target);
  return { file, size: details.size };
}

export async function deleteMediaAsset(id: string) {
  let storageKey: string | undefined;
  const deleted = await updateStudioDatabase((database) => {
    const asset = database.assets.find((candidate) => candidate.id === id);
    if (!asset) return false;
    const isReferenced =
      Object.values(database.draftPlacements).includes(id) ||
      Object.values(database.publishedPlacements).some((placement) => placement?.assetId === id) ||
      database.history.some((record) => record.previousAssetId === id || record.nextAssetId === id);
    if (isReferenced)
      throw new Error(
        "This image is assigned to a website location or rollback history. Replace the placement and retain its version.",
      );
    storageKey = asset.storageKey;
    database.assets = database.assets.filter((candidate) => candidate.id !== id);
    return true;
  });
  if (!deleted || !storageKey) return false;
  await rm(/* turbopackIgnore: true */ path.join(localStorageRoot(), storageKey), {
    recursive: true,
    force: true,
  });
  return true;
}

export async function assignDraftPlacement(slot: ImageSlotId, assetId: string | null) {
  return updateStudioDatabase((database) => {
    const asset = assetId ? database.assets.find((candidate) => candidate.id === assetId) : null;
    if (assetId && !asset) throw new Error("Choose an image that exists in the media library.");
    if (
      slot === "social-sharing" &&
      asset &&
      (asset.width < 1200 ||
        asset.height < 630 ||
        asset.width / asset.height < 1.6 ||
        asset.width / asset.height > 2)
    )
      throw new Error(
        "Social sharing artwork must be at least 1200 × 630 pixels with a wide 1.6–2.0 aspect ratio.",
      );
    database.draftPlacements[slot] = assetId;
  });
}

export async function publishDraftPlacements(ownerLogin: string) {
  return updateStudioDatabase((database) => {
    const changed: ImageSlotId[] = [];
    const now = new Date().toISOString();
    for (const [slotName, candidate] of Object.entries(database.draftPlacements)) {
      if (candidate === undefined) continue;
      const slot = slotName as ImageSlotId;
      const assetId = candidate;
      const asset = assetId ? database.assets.find((item) => item.id === assetId) : null;
      if (assetId && !asset)
        throw new Error("A selected image is missing. Refresh and review draft placements.");
      if (
        slot === "social-sharing" &&
        asset &&
        (asset.width < 1200 ||
          asset.height < 630 ||
          asset.width / asset.height < 1.6 ||
          asset.width / asset.height > 2)
      )
        throw new Error(
          "Social sharing artwork does not meet the 1200 × 630 minimum dimensions and wide aspect ratio.",
        );
      const previousAssetId = database.publishedPlacements[slot]?.assetId ?? null;
      if (previousAssetId === assetId) continue;
      if (assetId && asset) {
        asset.publicationState = "published";
        asset.modifiedAt = now;
      }
      if (assetId)
        database.publishedPlacements[slot] = { assetId, changedAt: now, changedBy: ownerLogin };
      else delete database.publishedPlacements[slot];
      database.history.unshift({
        id: randomUUID(),
        slot,
        previousAssetId,
        nextAssetId: assetId,
        changedAt: now,
        changedBy: ownerLogin,
        outcome: "published",
      });
      changed.push(slot);
    }
    database.draftPlacements = {};
    return changed;
  });
}

export async function rollbackPublication(historyId: string, ownerLogin: string) {
  return updateStudioDatabase((database) => {
    const original = database.history.find((record) => record.id === historyId);
    if (!original) throw new Error("The selected publication history entry no longer exists.");
    if (
      original.previousAssetId &&
      !database.assets.some((asset) => asset.id === original.previousAssetId)
    )
      throw new Error(
        "The previous image is no longer available; the published placement was not changed.",
      );
    const currentAssetId = database.publishedPlacements[original.slot]?.assetId ?? null;
    const restoredAssetId = original.previousAssetId;
    const now = new Date().toISOString();
    if (restoredAssetId)
      database.publishedPlacements[original.slot] = {
        assetId: restoredAssetId,
        changedAt: now,
        changedBy: ownerLogin,
      };
    else delete database.publishedPlacements[original.slot];
    database.history.unshift({
      id: randomUUID(),
      slot: original.slot,
      previousAssetId: currentAssetId,
      nextAssetId: restoredAssetId,
      changedAt: now,
      changedBy: ownerLogin,
      outcome: "rolled back",
    });
    return original.slot;
  });
}
