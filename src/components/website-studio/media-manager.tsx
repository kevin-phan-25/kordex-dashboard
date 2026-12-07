"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, FileImage, Grid2X2, List, Search, Trash2, Upload, X } from "lucide-react";
import {
  imageSlots,
  mediaCategories,
  type MediaAsset,
  type StudioDatabase,
} from "@/lib/studio/media-model";

type ViewMode = "grid" | "list";

export function MediaLibrary({ initialData }: { initialData: StudioDatabase }) {
  const [data, setData] = useState(initialData);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [view, setView] = useState<ViewMode>("grid");
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const [message, setMessage] = useState("");
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const filtered = useMemo(
    () =>
      data.assets.filter((asset) => {
        const matchesCategory = category === "All categories" || asset.category === category;
        const matchesQuery = `${asset.filename} ${asset.alt} ${asset.description}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [category, data.assets, query],
  );

  async function refresh() {
    const response = await fetch("/api/studio/media", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Unable to refresh media list.");
    setData(result);
  }

  async function removeAsset(asset: MediaAsset) {
    if (!window.confirm(`Delete ${asset.filename}? This cannot be undone.`)) return;
    const response = await fetch(`/api/studio/media/${asset.id}`, { method: "DELETE" });
    const result = response.status === 204 ? {} : await response.json();
    if (!response.ok) {
      setMessage(result.error || "Could not delete image.");
      return;
    }
    setSelected(null);
    setMessage("Image deleted from local media storage.");
    await refresh();
  }

  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">WEBSITE ASSETS</span>
          <h1>Media library</h1>
          <p>Images and diagrams for the public Kordex marketing website.</p>
        </div>
        <Link className="studio-button studio-button-primary" href="/admin/media/new">
          <Upload size={15} /> Upload images
        </Link>
      </header>
      <div className="studio-notice studio-screenshot-warning">
        <b>Before uploading product screenshots</b>
        <p>
          Remove credentials, tokens, internal addresses, customer identifiers, and sensitive
          infrastructure details. Uploaded images remain private until their placement is published.
        </p>
      </div>
      {message && (
        <p className="studio-inline-message" role="status">
          {message}
        </p>
      )}
      <div className="studio-library-toolbar">
        <label className="studio-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search media</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search filename or description"
          />
        </label>
        <label className="studio-filter">
          <span className="sr-only">Filter by category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All categories</option>
            {mediaCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <div className="studio-view-switch" role="group" aria-label="Media display mode">
          <button
            type="button"
            aria-pressed={view === "grid"}
            aria-label="Grid view"
            onClick={() => setView("grid")}
          >
            <Grid2X2 size={16} />
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            aria-label="List view"
            onClick={() => setView("list")}
          >
            <List size={16} />
          </button>
        </div>
      </div>
      {filtered.length ? (
        <div className={`studio-media-grid ${view === "list" ? "is-list" : ""}`}>
          {filtered.map((asset) => {
            const usedBy = imageSlots.filter(
              (slot) =>
                data.publishedPlacements[slot.id]?.assetId === asset.id ||
                data.draftPlacements[slot.id] === asset.id,
            );
            return (
              <button
                className="studio-media-card"
                type="button"
                key={asset.id}
                onClick={(event) => {
                  restoreFocusRef.current = event.currentTarget;
                  setSelected(asset);
                }}
              >
                <span className="studio-media-thumb">
                  <Image
                    src={`/api/studio/media/${asset.id}/preview?variant=thumbnail`}
                    alt=""
                    width={480}
                    height={480}
                    unoptimized
                  />
                </span>
                <span className="studio-media-card-copy">
                  <b>{asset.filename}</b>
                  <small>
                    {asset.category} · {asset.width} × {asset.height}
                  </small>
                  <small>
                    {formatBytes(asset.fileSize)} ·{" "}
                    {asset.publicationState === "published" ? "Published asset" : "Draft"}
                  </small>
                  {usedBy.length > 0 && (
                    <small>Used in {usedBy.map((slot) => slot.label).join(", ")}</small>
                  )}
                </span>
                <span className={`studio-state-pill ${asset.publicationState}`}>
                  {asset.publicationState}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="studio-empty-state">
          <FileImage size={27} aria-hidden="true" />
          <h2>No images match yet</h2>
          <p>
            Upload the owner-provided KORDEX artwork or a sanitized product screenshot to start the
            library.
          </p>
          <Link href="/admin/media/new" className="studio-button studio-button-primary">
            Upload an image <Upload size={15} />
          </Link>
        </div>
      )}
      <PlacementManager data={data} onRefresh={refresh} onMessage={setMessage} />
      {selected && (
        <MediaDetails
          asset={selected}
          onClose={() => {
            setSelected(null);
            window.setTimeout(() => restoreFocusRef.current?.focus(), 0);
          }}
          onDelete={() => removeAsset(selected)}
          onSaved={async () => {
            await refresh();
            const current = data.assets.find((asset) => asset.id === selected.id);
            if (current) setSelected(current);
          }}
        />
      )}
    </div>
  );
}

export function PlacementManager({
  data,
  onRefresh,
  onMessage,
  slots = imageSlots,
}: {
  data: StudioDatabase;
  onRefresh: () => Promise<void>;
  onMessage: (message: string) => void;
  slots?: readonly (typeof imageSlots)[number][];
}) {
  const [drafts, setDrafts] = useState(data.draftPlacements);
  const [saving, setSaving] = useState(false);
  const assigned = (slotId: (typeof imageSlots)[number]["id"]) =>
    Object.hasOwn(drafts, slotId)
      ? (drafts[slotId] ?? "")
      : (data.publishedPlacements[slotId]?.assetId ?? "");

  async function saveDraft(slot: (typeof imageSlots)[number]["id"]) {
    const response = await fetch("/api/studio/placements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slot, assetId: drafts[slot] || null }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not save placement draft.");
    await onRefresh();
  }

  async function publish() {
    if (
      !window.confirm(
        "Publish these image placement changes to this local development preview? This does not deploy the production website.",
      )
    )
      return;
    setSaving(true);
    try {
      const response = await fetch("/api/studio/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirm: true }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Publication failed.");
      setDrafts({});
      onMessage(
        result.published.length
          ? "Placements published to the local preview."
          : "There were no changed placements to publish.",
      );
      await onRefresh();
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "Publication failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section
      className="studio-panel studio-placement-panel"
      aria-labelledby="studio-placement-heading"
    >
      <div className="studio-panel-heading">
        <div>
          <span className="studio-eyebrow">DEFINED IMAGE SLOTS</span>
          <h2 id="studio-placement-heading">Website placements</h2>
        </div>
        <span className="studio-draft-count">
          {Object.keys(data.draftPlacements).length} draft changes
        </span>
      </div>
      <p>
        Assign an existing media asset to one of these approved locations. A draft assignment does
        not change the public website.
      </p>
      <div className="studio-slot-list">
        {slots.map((slot) => {
          const value = assigned(slot.id);
          const asset = data.assets.find((candidate) => candidate.id === value);
          const isDraft = Object.hasOwn(drafts, slot.id);
          return (
            <div className="studio-slot-row" key={slot.id}>
              <div>
                <b>{slot.label}</b>
                <small>
                  {isDraft
                    ? "Draft assignment"
                    : asset
                      ? "Current local published placement"
                      : "Using site fallback"}
                </small>
                {slot.id === "social-sharing" && (
                  <small>Requires 1200 × 630 minimum and a 1.6–2.0 wide aspect ratio.</small>
                )}
              </div>
              <select
                aria-label={`Image for ${slot.label}`}
                value={value}
                onChange={(event) =>
                  setDrafts((current) => ({ ...current, [slot.id]: event.target.value }))
                }
              >
                <option value="">Use site fallback</option>
                {data.assets.map((candidate) => (
                  <option value={candidate.id} key={candidate.id}>
                    {candidate.filename} · {candidate.category}
                  </option>
                ))}
              </select>
              <button
                className="studio-icon-button"
                type="button"
                aria-label={`Save draft for ${slot.label}`}
                disabled={saving || !Object.hasOwn(drafts, slot.id)}
                onClick={() =>
                  void saveDraft(slot.id).catch((error: unknown) =>
                    onMessage(error instanceof Error ? error.message : "Could not save draft."),
                  )
                }
              >
                <Check size={16} />
              </button>
            </div>
          );
        })}
      </div>
      <div className="studio-placement-actions">
        <Link className="studio-button studio-button-secondary" href="/admin/preview">
          Preview changes
        </Link>
        <button
          className="studio-button studio-button-primary"
          type="button"
          disabled={saving || !Object.keys(data.draftPlacements).length}
          onClick={() => void publish()}
        >
          {saving ? "Publishing…" : "Publish to local preview"}
        </button>
      </div>
    </section>
  );
}

function MediaDetails({
  asset,
  onClose,
  onDelete,
  onSaved,
}: {
  asset: MediaAsset;
  onClose: () => void;
  onDelete: () => void;
  onSaved: () => Promise<void>;
}) {
  const dialogRef = useRef<HTMLElement>(null);
  const [alt, setAlt] = useState(asset.alt);
  const [description, setDescription] = useState(asset.description);
  const [category, setCategory] = useState(asset.category);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    dialogRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]",
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);
  async function save() {
    setSaving(true);
    try {
      const response = await fetch(`/api/studio/media/${asset.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ alt, description, category }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save metadata.");
      setError("Metadata saved.");
      await onSaved();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save metadata.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="studio-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        tabIndex={-1}
        className="studio-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="studio-asset-title"
      >
        <header>
          <div>
            <span className="studio-eyebrow">IMAGE DETAILS · VERSION {asset.version}</span>
            <h2 id="studio-asset-title">{asset.filename}</h2>
          </div>
          <button
            className="studio-icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close image details"
          >
            <X size={18} />
          </button>
        </header>
        <Image
          className="studio-detail-image"
          src={`/api/studio/media/${asset.id}/preview`}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          unoptimized
        />
        <div className="studio-detail-facts">
          <span>
            {asset.width} × {asset.height}
          </span>
          <span>{formatBytes(asset.fileSize)}</span>
          <span>{asset.contentType}</span>
          <span>{new Date(asset.createdAt).toLocaleString()}</span>
          <span>SHA-256 {asset.checksumSha256.slice(0, 16)}…</span>
        </div>
        <label className="studio-field">
          Alternative text
          <input maxLength={500} value={alt} onChange={(event) => setAlt(event.target.value)} />
        </label>
        <label className="studio-field">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as MediaAsset["category"])}
          >
            {mediaCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="studio-field">
          Description
          <textarea
            maxLength={2000}
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>
        <p className="studio-inline-message" aria-live="polite">
          {error}
        </p>
        <footer>
          <button className="studio-button studio-button-danger" type="button" onClick={onDelete}>
            <Trash2 size={15} /> Delete image
          </button>
          <button
            className="studio-button studio-button-primary"
            type="button"
            disabled={saving}
            onClick={() => void save()}
          >
            {saving ? "Saving…" : "Save metadata"}
          </button>
        </footer>
      </section>
    </div>
  );
}

export function MediaUploadForm({
  maxUploadBytes,
  maxImagePixels,
  maxImageEdge,
}: {
  maxUploadBytes: number;
  maxImagePixels: number;
  maxImageEdge: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [alts, setAlts] = useState<string[]>([]);
  const [category, setCategory] = useState<(typeof mediaCategories)[number]>("Brand artwork");
  const [kind, setKind] = useState<MediaAsset["kind"]>("brand art");
  const [description, setDescription] = useState("");
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);
  const activeRequest = useRef<XMLHttpRequest | null>(null);
  const validFiles = files.every((file, index) => alts[index]?.trim().length >= 3);

  function addFiles(newFiles: File[]) {
    const images = newFiles.filter((file) =>
      ["image/png", "image/jpeg", "image/webp", "image/avif"].includes(file.type),
    );
    if (images.length !== newFiles.length)
      setMessage("Some files were skipped. Choose PNG, JPEG, WebP, or AVIF images only.");
    setFiles((current) => [...current, ...images]);
    setAlts((current) => [...current, ...images.map(() => "")]);
  }

  function cancelUpload() {
    activeRequest.current?.abort();
    setBusy(false);
    setMessage("Upload cancelled. Any completed image uploads remain saved as drafts.");
  }

  async function uploadOne(file: File, alt: string, index: number, total: number) {
    await new Promise<void>((resolve, reject) => {
      const form = new FormData();
      form.set("file", file);
      form.set("alt", alt);
      form.set("description", description);
      form.set("category", category);
      form.set("kind", kind);
      const request = new XMLHttpRequest();
      activeRequest.current = request;
      request.open("POST", "/api/studio/media");
      request.upload.onprogress = (event) => {
        if (event.lengthComputable)
          setProgress(Math.round(((index + event.loaded / event.total) / total) * 100));
      };
      request.onload = () => {
        const result = JSON.parse(request.responseText || "{}");
        if (request.status < 200 || request.status >= 300)
          reject(new Error(result.error || `${file.name} could not be uploaded.`));
        else resolve();
      };
      request.onerror = () => reject(new Error(`Network error while uploading ${file.name}.`));
      request.onabort = () => reject(new Error("Upload was cancelled."));
      request.send(form);
    });
  }

  async function submit() {
    if (!files.length || !validFiles) return;
    setBusy(true);
    setProgress(0);
    setMessage("");
    try {
      for (const [index, file] of files.entries())
        await uploadOne(file, alts[index], index, files.length);
      setProgress(100);
      setMessage(
        `${files.length} image${files.length === 1 ? "" : "s"} uploaded as private drafts.`,
      );
      setFiles([]);
      setAlts([]);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      activeRequest.current = null;
      setBusy(false);
    }
  }

  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">PRIVATE MEDIA INGEST</span>
          <h1>Upload images</h1>
          <p>
            Images are validated, optimized, and kept as drafts until placement and publication.
          </p>
        </div>
        <Link href="/admin/media" className="studio-button studio-button-secondary">
          Media library
        </Link>
      </header>
      <div className="studio-notice studio-screenshot-warning">
        <b>Sanitize screenshots before upload.</b>
        <p>
          Remove credentials, API keys, internal IP addresses, customer identifiers, tokens, and
          sensitive infrastructure details. SVG uploads are blocked.
        </p>
      </div>
      <div
        className={`studio-drop-zone ${dragging ? "is-dragging" : ""}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(Array.from(event.dataTransfer.files));
        }}
      >
        <Upload size={24} aria-hidden="true" />
        <h2>Drop image files here</h2>
        <p>
          PNG, JPEG, WebP, or AVIF · up to {formatBytes(maxUploadBytes)} ·{" "}
          {Math.round(maxImagePixels / 1_000_000)} megapixels and {maxImageEdge.toLocaleString()} px
          per edge
        </p>
        <button
          className="studio-button studio-button-secondary"
          type="button"
          onClick={() => inputRef.current?.click()}
        >
          Choose files
        </button>
        <input
          ref={inputRef}
          className="sr-only"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif"
          multiple
          onChange={(event) => addFiles(Array.from(event.target.files ?? []))}
        />
      </div>
      {files.length > 0 && (
        <section className="studio-upload-list" aria-label="Selected image files">
          {files.map((file, index) => (
            <div className="studio-upload-row" key={`${file.name}-${index}`}>
              <SelectedFilePreview file={file} />
              <div>
                <b>{file.name}</b>
                <small>{formatBytes(file.size)}</small>
              </div>
              <label>
                Alternative text
                <input
                  required
                  minLength={3}
                  maxLength={500}
                  value={alts[index]}
                  onChange={(event) =>
                    setAlts((current) =>
                      current.map((value, i) => (i === index ? event.target.value : value)),
                    )
                  }
                />
              </label>
              <button
                className="studio-icon-button"
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => {
                  setFiles((current) => current.filter((_, i) => i !== index));
                  setAlts((current) => current.filter((_, i) => i !== index));
                }}
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </section>
      )}
      <section className="studio-panel studio-upload-options">
        <h2>Image details</h2>
        <div className="studio-form-grid">
          <label className="studio-field">
            Category
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as (typeof mediaCategories)[number])
              }
            >
              {mediaCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="studio-field">
            Image kind
            <select
              value={kind}
              onChange={(event) => setKind(event.target.value as MediaAsset["kind"])}
            >
              <option value="brand art">Brand artwork</option>
              <option value="product screenshot">Actual product screenshot</option>
              <option value="illustrative preview">Illustrative product preview</option>
              <option value="architecture illustration">Architecture illustration</option>
            </select>
          </label>
          <label className="studio-field studio-field-wide">
            Description
            <textarea
              maxLength={2000}
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What is this image for? Avoid sensitive infrastructure detail."
            />
          </label>
        </div>
      </section>
      {busy && (
        <div className="studio-progress">
          <span>Uploading… {progress}%</span>
          <progress value={progress} max={100} />
          <button
            className="studio-button studio-button-secondary"
            type="button"
            onClick={cancelUpload}
          >
            Cancel upload
          </button>
        </div>
      )}
      {message && (
        <p className="studio-inline-message" role="status">
          {message}
        </p>
      )}
      <div className="studio-upload-actions">
        <Link className="studio-button studio-button-secondary" href="/admin/media">
          Cancel
        </Link>
        <button
          className="studio-button studio-button-primary"
          type="button"
          disabled={!files.length || !validFiles || busy}
          onClick={() => void submit()}
        >
          {busy
            ? "Uploading images…"
            : `Upload ${files.length || "selected"} image${files.length === 1 ? "" : "s"}`}
        </button>
      </div>
    </div>
  );
}

function formatBytes(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function SelectedFilePreview({ file }: { file: File }) {
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    if (imageRef.current) imageRef.current.src = objectUrl;
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);
  return (
    <span className="studio-selected-file-preview">
      <Image
        ref={imageRef}
        src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
        alt=""
        width={48}
        height={48}
        unoptimized
      />
    </span>
  );
}
