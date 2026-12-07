import { isStudioAuthConfigured } from "@/lib/studio/authz";
import { localStorageEnabled } from "@/lib/studio/local-store";
import { StorageConfiguration } from "@/components/website-studio/studio-pages";

export const metadata = { title: "Studio settings | Kordex Website Studio" };

export default function WebsiteStudioSettingsPage() {
  return (
    <StorageConfiguration
      localEnabled={localStorageEnabled()}
      authConfigured={isStudioAuthConfigured()}
    />
  );
}
