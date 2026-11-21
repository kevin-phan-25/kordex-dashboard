export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
export const siteName = "Kordex Fleet Platform";
export const defaultDescription =
  "Discover, coordinate, and govern infrastructure lifecycle operations with Kordex Fleet Platform.";
