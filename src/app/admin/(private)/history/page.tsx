import { PublicationHistory } from "@/components/website-studio/studio-pages";
import { emptyStudioDatabase } from "@/lib/studio/media-model";
import { getStudioDatabase, localStorageEnabled } from "@/lib/studio/local-store";

export const metadata = { title: "Publication history | Kordex Website Studio" };

export default async function PublicationHistoryPage() {
  const data = localStorageEnabled()
    ? await getStudioDatabase()
    : structuredClone(emptyStudioDatabase);
  return <PublicationHistory initialData={data} />;
}
