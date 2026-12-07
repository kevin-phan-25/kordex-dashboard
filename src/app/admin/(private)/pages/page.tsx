import { PlacementPage } from "@/components/website-studio/studio-pages";
import { emptyStudioDatabase } from "@/lib/studio/media-model";
import { getStudioDatabase, localStorageEnabled } from "@/lib/studio/local-store";

export const metadata = { title: "Image placements | Kordex Website Studio" };

export default async function WebsitePlacementsPage() {
  const data = localStorageEnabled()
    ? await getStudioDatabase()
    : structuredClone(emptyStudioDatabase);
  return (
    <div className="studio-page">
      <header className="studio-page-heading">
        <div>
          <span className="studio-eyebrow">PUBLIC PAGE CONTENT</span>
          <h1>Image placements</h1>
          <p>Choose media for the supported public website image slots.</p>
        </div>
      </header>
      <div className="studio-notice">
        <b>Only predefined image slots are editable.</b>
        <p>This interface cannot edit or inject HTML, JavaScript, or arbitrary image URLs.</p>
      </div>
      <PlacementPage initialData={data} />
    </div>
  );
}
