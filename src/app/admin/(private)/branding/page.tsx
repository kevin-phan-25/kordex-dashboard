import { PlacementPage } from "@/components/website-studio/studio-pages";
import { emptyStudioDatabase } from "@/lib/studio/media-model";
import { getStudioDatabase, localStorageEnabled } from "@/lib/studio/local-store";

export const metadata = { title: "Branding | Kordex Website Studio" };

export default async function BrandingPage() {
  const data = localStorageEnabled()
    ? await getStudioDatabase()
    : structuredClone(emptyStudioDatabase);
  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">BRAND ASSETS</span>
          <h1>Branding</h1>
          <p>
            Manage approved wordmark, logo, icon, favicon, homepage artwork, and social image
            locations.
          </p>
        </div>
      </header>
      <div className="studio-notice">
        <b>Official identity is fixed.</b>
        <p>
          The KORDEX name and “Kubernetes Orchestrated Reliable Delegation with Enforced eXecution”
          remain the site identity. Branding settings change image files and placements only.
        </p>
      </div>
      <PlacementPage
        initialData={data}
        slotIds={[
          "primary-wordmark",
          "compact-logo",
          "standalone-icon",
          "favicon",
          "light-logo",
          "dark-logo",
          "homepage-hero",
          "social-sharing",
          "github-marketing",
          "footer-brand",
        ]}
      />
    </div>
  );
}
