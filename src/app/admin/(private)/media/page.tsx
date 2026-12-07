import { MediaLibrary } from "@/components/website-studio/media-manager";
import { emptyStudioDatabase } from "@/lib/studio/media-model";
import { getStudioDatabase, localStorageEnabled } from "@/lib/studio/local-store";

export const metadata = { title: "Media library | Kordex Website Studio" };

export default async function MediaLibraryPage() {
  const data = localStorageEnabled()
    ? await getStudioDatabase()
    : structuredClone(emptyStudioDatabase);
  return <MediaLibrary initialData={data} />;
}
