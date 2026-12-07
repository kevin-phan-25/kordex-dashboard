import { DraftPreview } from "@/components/website-studio/studio-pages";
import { emptyStudioDatabase } from "@/lib/studio/media-model";
import { getStudioDatabase, localStorageEnabled } from "@/lib/studio/local-store";

export const metadata = { title: "Placement preview | Kordex Website Studio" };

export default async function PlacementPreviewPage() {
  const data = localStorageEnabled()
    ? await getStudioDatabase()
    : structuredClone(emptyStudioDatabase);
  return <DraftPreview data={data} />;
}
