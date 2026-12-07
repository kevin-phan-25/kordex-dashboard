export const mediaCategories = [
  "Brand artwork",
  "Homepage",
  "Logos",
  "Product screenshots",
  "Architecture",
  "Community",
  "Enterprise",
  "Social media",
  "Documentation",
  "Release announcements",
] as const;

export type MediaCategory = (typeof mediaCategories)[number];

export const imageSlots = [
  { id: "primary-wordmark", label: "Primary wordmark" },
  { id: "compact-logo", label: "Compact logo" },
  { id: "standalone-icon", label: "Standalone brand icon" },
  { id: "favicon", label: "Favicon image" },
  { id: "light-logo", label: "Light-background logo" },
  { id: "dark-logo", label: "Dark-background logo" },
  { id: "homepage-hero", label: "Homepage hero artwork" },
  { id: "homepage-architecture", label: "Homepage architecture illustration" },
  { id: "about-banner", label: "About page banner" },
  { id: "community-banner", label: "Community edition banner" },
  { id: "enterprise-banner", label: "Enterprise edition banner" },
  { id: "security-illustration", label: "Security page illustration" },
  { id: "product-tour", label: "Product Tour screenshot" },
  { id: "deployment-illustration", label: "Deployment page illustration" },
  { id: "social-sharing", label: "Social sharing image" },
  { id: "github-marketing", label: "GitHub marketing artwork" },
  { id: "footer-brand", label: "Footer brand artwork" },
] as const;

export type ImageSlotId = (typeof imageSlots)[number]["id"];

export type MediaAsset = {
  id: string;
  filename: string;
  contentType: "image/png" | "image/jpeg" | "image/webp" | "image/avif";
  width: number;
  height: number;
  fileSize: number;
  checksumSha256: string;
  alt: string;
  description: string;
  category: MediaCategory;
  createdAt: string;
  modifiedAt: string;
  version: number;
  publicationState: "draft" | "published";
  kind: "product screenshot" | "illustrative preview" | "architecture illustration" | "brand art";
  uploadedBy: string;
  storageKey: string;
};

export type SiteMediaPlacement = {
  assetId: string;
  changedAt: string;
  changedBy: string;
};

export type PublicationRecord = {
  id: string;
  slot: ImageSlotId;
  previousAssetId: string | null;
  nextAssetId: string | null;
  changedAt: string;
  changedBy: string;
  outcome: "published" | "rolled back";
};

export type StudioDatabase = {
  schemaVersion: 1;
  revision: number;
  assets: MediaAsset[];
  draftPlacements: Partial<Record<ImageSlotId, string | null>>;
  publishedPlacements: Partial<Record<ImageSlotId, SiteMediaPlacement>>;
  history: PublicationRecord[];
};

export const emptyStudioDatabase: StudioDatabase = {
  schemaVersion: 1,
  revision: 0,
  assets: [],
  draftPlacements: {},
  publishedPlacements: {},
  history: [],
};
