import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sharp from "sharp";
import {
  assignDraftPlacement,
  createMediaAsset,
  deleteMediaAsset,
  getStoredVariant,
  getStudioDatabase,
  inspectImage,
  localStorageEnabled,
  publishDraftPlacements,
  rollbackPublication,
} from "../src/lib/studio/local-store.ts";

test("media uploads persist, publish explicitly, protect active assets, and roll back", async () => {
  const dataDir = await mkdtemp(path.join(tmpdir(), "kordex-studio-test-"));
  const previous = {
    nodeEnv: process.env.NODE_ENV,
    vercel: process.env.VERCEL,
    cwd: process.cwd(),
  };
  process.chdir(dataDir);
  process.env.NODE_ENV = "test";
  delete process.env.VERCEL;

  try {
    const firstBytes = await sharp({
      create: { width: 8, height: 6, channels: 3, background: { r: 12, g: 50, b: 80 } },
    })
      .png()
      .toBuffer();
    const secondBytes = await sharp({
      create: { width: 5, height: 5, channels: 3, background: { r: 40, g: 90, b: 140 } },
    })
      .jpeg()
      .toBuffer();

    const first = await createMediaAsset({
      bytes: firstBytes,
      filename: "original-owner-banner.png",
      alt: "Fictional Kordex banner sample",
      description: "Local test asset",
      category: "Brand artwork",
      kind: "brand art",
      ownerLogin: "owner-example",
    });
    assert.equal(first.publicationState, "draft");
    assert.equal(first.contentType, "image/png");
    assert.equal(first.width, 8);
    assert.equal(first.uploadedBy, "owner-example");
    const preview = await getStoredVariant(first, "preview");
    assert.ok(preview.size > 0);

    await assert.rejects(() => inspectImage(Buffer.from("<svg><script>alert(1)</script></svg>")));
    await assert.rejects(() => inspectImage(Buffer.alloc(10 * 1024 * 1024 + 1)), /10 MB/);

    await assignDraftPlacement("homepage-hero", first.id);
    let database = await getStudioDatabase();
    assert.equal(database.publishedPlacements["homepage-hero"], undefined);
    assert.equal(database.draftPlacements["homepage-hero"], first.id);

    await publishDraftPlacements("owner-example");
    database = await getStudioDatabase();
    assert.equal(database.publishedPlacements["homepage-hero"]?.assetId, first.id);
    const firstPublication = database.history[0];
    assert.equal(firstPublication.previousAssetId, null);
    assert.equal(firstPublication.nextAssetId, first.id);
    await assert.rejects(() => deleteMediaAsset(first.id), /assigned to a website location/);

    const second = await createMediaAsset({
      bytes: secondBytes,
      filename: "replacement.jpg",
      alt: "Fictional replacement sample",
      description: "Second local test asset",
      category: "Homepage",
      kind: "illustrative preview",
      ownerLogin: "owner-example",
    });
    await assignDraftPlacement("homepage-hero", second.id);
    database = await getStudioDatabase();
    assert.equal(database.publishedPlacements["homepage-hero"]?.assetId, first.id);
    assert.equal(database.draftPlacements["homepage-hero"], second.id);
    await publishDraftPlacements("owner-example");
    database = await getStudioDatabase();
    assert.equal(database.publishedPlacements["homepage-hero"]?.assetId, second.id);

    await rollbackPublication(database.history[0].id, "owner-example");
    database = await getStudioDatabase();
    assert.equal(database.publishedPlacements["homepage-hero"]?.assetId, first.id);
    assert.equal(database.history[0].outcome, "rolled back");
    await assert.rejects(() => deleteMediaAsset(first.id), /assigned to a website location/);

    const child = spawnSync(
      process.execPath,
      [
        "--experimental-strip-types",
        "--input-type=module",
        "--eval",
        `import { getStudioDatabase } from ${JSON.stringify(new URL("../src/lib/studio/local-store.ts", import.meta.url).href)}; console.log((await getStudioDatabase()).assets.length)`,
      ],
      {
        cwd: dataDir,
        encoding: "utf8",
        env: { ...process.env, NODE_ENV: "test", VERCEL: "" },
      },
    );
    assert.equal(child.status, 0, child.stderr);
    assert.equal(
      child.stdout.trim(),
      "2",
      "metadata and assets survive a separate application process",
    );

    process.env.NODE_ENV = "production";
    assert.equal(localStorageEnabled(), false, "local storage is disabled in production");
  } finally {
    process.chdir(previous.cwd);
    await rm(dataDir, { recursive: true, force: true });
    if (previous.nodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previous.nodeEnv;
    if (previous.vercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = previous.vercel;
  }
});
