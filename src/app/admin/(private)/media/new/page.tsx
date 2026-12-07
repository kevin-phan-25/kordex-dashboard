import { MediaUploadForm } from "@/components/website-studio/media-manager";
import { MAX_IMAGE_EDGE, MAX_IMAGE_PIXELS, MAX_UPLOAD_BYTES } from "@/lib/studio/local-store";

export const metadata = { title: "Upload images | Kordex Website Studio" };

export default function NewMediaPage() {
  return (
    <MediaUploadForm
      maxUploadBytes={MAX_UPLOAD_BYTES}
      maxImagePixels={MAX_IMAGE_PIXELS}
      maxImageEdge={MAX_IMAGE_EDGE}
    />
  );
}
