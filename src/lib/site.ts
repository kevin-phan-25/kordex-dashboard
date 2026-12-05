export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
export const siteName = "Kordex Fleet Platform";
export const defaultDescription =
  "One control plane for clusters, nodes, and maintenance. Discover fleet inventory, require approval, execute with local safeguards, and verify outcomes.";
