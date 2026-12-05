const productionSiteUrl = "https://kordex-dashboard.vercel.app";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const configuredLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(?:\/|$)/i.test(
  configuredSiteUrl || "",
);
export const siteUrl = (
  process.env.NODE_ENV === "production" && configuredLocalhost
    ? productionSiteUrl
    : configuredSiteUrl || productionSiteUrl
).replace(/\/$/, "");
export const siteName = "Kordex Fleet Platform";
export const defaultDescription =
  "One control plane for clusters, nodes, and maintenance. Discover fleet inventory, require approval, execute with local safeguards, and verify outcomes.";
