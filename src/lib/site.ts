export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
export const siteName = process.env.NEXT_PUBLIC_PRODUCT_NAME || "Kordex Fleet Platform";
export const defaultDescription =
  "Maintain any infrastructure. With confidence. Kordex coordinates infrastructure lifecycle operations with safety controls close to the systems doing the work.";
