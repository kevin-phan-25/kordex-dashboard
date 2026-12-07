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
export const siteName = "KORDEX";
export const communityRepoUrl = "https://github.com/kevin-phan-25/kordex";
export const communityGettingStartedUrl = `${communityRepoUrl}/blob/develop/docs/community-early-adopter.md`;
export const communityDiscussionsUrl = `${communityRepoUrl}/discussions`;
export const defaultDescription =
  "KORDEX means Kubernetes Orchestrated Reliable Delegation with Enforced eXecution. Coordinate supported Kubernetes maintenance through signed authorization, independent local safety, and verified outcomes.";
