import Link from "next/link";
import { ArrowUpRight, Images, MonitorPlay, RotateCcw } from "lucide-react";
import { getStudioDatabase, localStorageEnabled } from "@/lib/studio/local-store";

export const metadata = { title: "Website Studio | Kordex" };

export default async function WebsiteStudioDashboard() {
  const configured = localStorageEnabled();
  const database = configured ? await getStudioDatabase() : null;
  const publishedCount = database ? Object.keys(database.publishedPlacements).length : 0;
  const pendingCount = database ? Object.keys(database.draftPlacements).length : 0;

  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">OWNER WORKSPACE</span>
          <h1>Website Studio</h1>
          <p>Manage public marketing site images and placements.</p>
        </div>
        <span className={`studio-storage-badge ${configured ? "is-local" : "is-unavailable"}`}>
          <i aria-hidden="true" />{" "}
          {configured ? "Local development storage" : "Storage not configured"}
        </span>
      </header>

      {!configured && (
        <div className="studio-notice" role="status">
          <b>Media storage is fail-closed here.</b>
          <p>
            This deployment has no durable media provider. Local file storage is enabled only when
            running the development server; it is never used on Vercel.
          </p>
        </div>
      )}

      <section className="studio-stat-grid" aria-label="Website media status">
        <article>
          <span>Media assets</span>
          <strong>{database?.assets.length ?? 0}</strong>
          <small>Stored image versions</small>
        </article>
        <article>
          <span>Published placements</span>
          <strong>{publishedCount}</strong>
          <small>Active website slots</small>
        </article>
        <article>
          <span>Draft changes</span>
          <strong>{pendingCount}</strong>
          <small>Awaiting owner publication</small>
        </article>
        <article>
          <span>Publication history</span>
          <strong>{database?.history.length ?? 0}</strong>
          <small>Recorded local changes</small>
        </article>
      </section>

      <section className="studio-panel">
        <div className="studio-panel-heading">
          <div>
            <span className="studio-eyebrow">MEDIA WORKFLOW</span>
            <h2>Update website artwork</h2>
          </div>
          <Images size={18} aria-hidden="true" />
        </div>
        <p>
          Upload an image, assign it to a predefined website location, inspect a preview, then
          explicitly publish it.
        </p>
        <div className="studio-quick-links">
          <Link className="studio-button studio-button-primary" href="/admin/media/new">
            Upload image <ArrowUpRight size={15} />
          </Link>
          <Link className="studio-button studio-button-secondary" href="/admin/media">
            Open media library <Images size={15} />
          </Link>
          <Link className="studio-button studio-button-secondary" href="/admin/preview">
            Preview draft placements <MonitorPlay size={15} />
          </Link>
          <Link className="studio-button studio-button-secondary" href="/admin/history">
            Publication history <RotateCcw size={15} />
          </Link>
        </div>
      </section>

      <div className="studio-dashboard-footnote">
        <b>Owner control only.</b> Uploads stay private until assigned and explicitly published. On
        this local backend, publish updates the local preview; it does not deploy the public
        website.
      </div>
    </div>
  );
}
