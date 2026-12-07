"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Monitor, RotateCcw, Smartphone } from "lucide-react";
import { imageSlots, type ImageSlotId, type StudioDatabase } from "@/lib/studio/media-model";
import { PlacementManager } from "./media-manager";

export function PlacementPage({
  initialData,
  slotIds,
}: {
  initialData: StudioDatabase;
  slotIds?: ImageSlotId[];
}) {
  const [data, setData] = useState(initialData);
  const [message, setMessage] = useState("");
  async function refresh() {
    const response = await fetch("/api/studio/placements", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not refresh image placements.");
    setData(result);
  }
  const slots = slotIds ? imageSlots.filter((slot) => slotIds.includes(slot.id)) : imageSlots;

  return (
    <>
      {message && (
        <p className="studio-inline-message" role="status">
          {message}
        </p>
      )}
      <PlacementManager data={data} slots={slots} onRefresh={refresh} onMessage={setMessage} />
    </>
  );
}

export function DraftPreview({ data }: { data: StudioDatabase }) {
  const [width, setWidth] = useState<"desktop" | "mobile">("desktop");
  const [slotId, setSlotId] = useState<ImageSlotId>("homepage-hero");
  const selectedId = Object.hasOwn(data.draftPlacements, slotId)
    ? data.draftPlacements[slotId]
    : data.publishedPlacements[slotId]?.assetId;
  const asset = data.assets.find((candidate) => candidate.id === selectedId);

  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">PRIVATE PREVIEW</span>
          <h1>Placement preview</h1>
          <p>Review an image in a branded example layout before local publication.</p>
        </div>
        <Link href="/admin/media" className="studio-button studio-button-secondary">
          Media library <ArrowUpRight size={15} />
        </Link>
      </header>
      <div className="studio-notice">
        <b>Preview scope</b>
        <p>
          This is an isolated placement preview with sample marketing copy, not a live render of the
          full public page. Draft image files are accessible only to the authenticated owner.
        </p>
      </div>
      <div className="studio-preview-controls">
        <label className="studio-field">
          Website location
          <select value={slotId} onChange={(event) => setSlotId(event.target.value as ImageSlotId)}>
            {imageSlots.map((slot) => (
              <option value={slot.id} key={slot.id}>
                {slot.label}
              </option>
            ))}
          </select>
        </label>
        <div role="group" aria-label="Preview viewport">
          <button
            className={width === "desktop" ? "is-selected" : ""}
            type="button"
            aria-pressed={width === "desktop"}
            onClick={() => setWidth("desktop")}
          >
            <Monitor size={16} /> Desktop
          </button>
          <button
            className={width === "mobile" ? "is-selected" : ""}
            type="button"
            aria-pressed={width === "mobile"}
            onClick={() => setWidth("mobile")}
          >
            <Smartphone size={16} /> Mobile
          </button>
        </div>
      </div>
      <div className="studio-preview-stage">
        <div className={`studio-preview-window is-${width}`}>
          <div className="studio-preview-chrome">
            <i />
            <i />
            <i />
            <span>kordex-dashboard.vercel.app · sample preview</span>
          </div>
          <div className="studio-preview-hero">
            <div>
              <span>VENDOR-NEUTRAL INFRASTRUCTURE</span>
              <h2>
                Upgrade infrastructure.
                <br />
                <em>Not your risk.</em>
              </h2>
              <p>Coordinate maintenance with independent local safety and auditable outcomes.</p>
            </div>
            <div className="studio-preview-art">
              {asset ? (
                <Image
                  src={`/api/studio/media/${asset.id}/preview`}
                  alt={asset.alt}
                  width={asset.width}
                  height={asset.height}
                  unoptimized
                />
              ) : (
                <div className="studio-preview-empty">
                  <b>Using current fallback</b>
                  <small>Choose an image in the placement control to preview it here.</small>
                </div>
              )}
            </div>
          </div>
          <div className="studio-preview-status">
            Illustrative sample preview · {imageSlots.find((slot) => slot.id === slotId)?.label}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PublicationHistory({ initialData }: { initialData: StudioDatabase }) {
  const [data, setData] = useState(initialData);
  const [message, setMessage] = useState("");
  async function rollback(historyId: string) {
    if (
      !window.confirm(
        "Restore the previous image assigned to this website location? The current placement will remain in history.",
      )
    )
      return;
    const response = await fetch("/api/studio/rollback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ historyId, confirm: true }),
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error || "Rollback failed.");
      return;
    }
    setMessage(
      `Restored the previous image for ${imageSlots.find((slot) => slot.id === result.rolledBack)?.label || result.rolledBack}. This is a local preview change.`,
    );
    const refreshed = await fetch("/api/studio/media", { cache: "no-store" });
    if (refreshed.ok) setData(await refreshed.json());
  }
  const assetName = (id: string | null) =>
    id
      ? data.assets.find((asset) => asset.id === id)?.filename || "Unavailable image"
      : "Site fallback";

  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">CHANGE RECORD</span>
          <h1>Publication history</h1>
          <p>Review local publication and rollback activity before changing a placement again.</p>
        </div>
        <RotateCcw size={20} aria-hidden="true" />
      </header>
      <div className="studio-notice">
        <b>History belongs to this configured storage backend.</b>
        <p>
          Each entry records the location, previous and new image references, timestamp, authorized
          owner, and outcome. Local history does not indicate a production deployment.
        </p>
      </div>
      {message && (
        <p className="studio-inline-message" role="status">
          {message}
        </p>
      )}
      {data.history.length ? (
        <ol className="studio-history-list">
          {data.history.map((record) => (
            <li key={record.id}>
              <div className="studio-history-dot" aria-hidden="true" />
              <div className="studio-history-content">
                <span className="studio-eyebrow">
                  {record.outcome.toUpperCase()} · {new Date(record.changedAt).toLocaleString()}
                </span>
                <h2>{imageSlots.find((slot) => slot.id === record.slot)?.label}</h2>
                <p>
                  <b>{assetName(record.previousAssetId)}</b> <span aria-hidden="true">→</span>{" "}
                  <b>{assetName(record.nextAssetId)}</b>
                </p>
                <small>Changed by @{record.changedBy}</small>
                <button
                  className="studio-button studio-button-secondary"
                  type="button"
                  onClick={() => void rollback(record.id)}
                >
                  Restore previous image
                </button>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="studio-empty-state">
          <RotateCcw size={26} aria-hidden="true" />
          <h2>No publication history yet</h2>
          <p>
            After a draft placement is explicitly published, its previous and new image references
            will appear here.
          </p>
        </div>
      )}
    </div>
  );
}

export function StorageConfiguration({
  localEnabled,
  authConfigured,
}: {
  localEnabled: boolean;
  authConfigured: boolean;
}) {
  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">OWNER CONFIGURATION</span>
          <h1>Studio settings</h1>
          <p>Current server-side configuration state. Secret values are never displayed.</p>
        </div>
      </header>
      <section className="studio-settings-list" aria-label="Website Studio configuration status">
        <article>
          <span>Owner authentication</span>
          <b className={authConfigured ? "is-configured" : "is-missing"}>
            {authConfigured ? "Configured" : "Missing owner OAuth configuration"}
          </b>
          <p>
            GitHub OAuth is restricted to the STUDIO_OWNER_GITHUB_LOGIN value and checked on the
            server for every private page and mutation.
          </p>
        </article>
        <article>
          <span>Media storage</span>
          <b className={localEnabled ? "is-configured" : "is-missing"}>
            {localEnabled
              ? "Local development backend"
              : "Persistent production backend not configured"}
          </b>
          <p>
            Local files survive development server restarts. Vercel writes are disabled; configure a
            durable private object store before production media management.
          </p>
        </article>
        <article>
          <span>Draft publication</span>
          <b className="is-configured">Owner confirmation required</b>
          <p>
            Local publication changes only this local preview. No production branch, deployment, or
            external storage is modified by this Studio build.
          </p>
        </article>
      </section>
      <div className="studio-notice">
        <b>Required owner actions for production access</b>
        <p>
          Create a dedicated GitHub OAuth App with callback{" "}
          <code>https://kordex-dashboard.vercel.app/api/auth/callback/github</code>, set the
          owner-only environment variables, then configure a durable private draft store and an
          approved publication flow. Do not store secrets in the repository.
        </p>
      </div>
    </div>
  );
}
