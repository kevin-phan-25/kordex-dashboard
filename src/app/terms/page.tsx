import { PageHero } from "@/components/marketing";

export const metadata = {
  title: "Terms",
  description:
    "Scope and limitations of this Kordex Fleet Platform website and sample product tour.",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms" },
};
export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="TERMS"
        title="Website and demonstration scope."
        description="These notes describe the public website and sample tour. They are not a product subscription, service-level, or customer deployment agreement."
      />
      <article className="shell policy-content">
        <div className="policy-updated">Website scope · reviewed November 2026</div>
        <section>
          <h2>Public information</h2>
          <p>
            Website content describes the Kordex Fleet Platform implementation based on available
            project documentation. Capability status and qualification can change as the product
            evolves; consult the current documentation and qualification record before making
            deployment decisions.
          </p>
        </section>
        <section>
          <h2>Sample demonstration</h2>
          <p>
            The interactive tour is a simulated, browser-only experience using fictional
            organization, cluster, node, and campaign data. It does not operate infrastructure,
            create a real approval, or represent evidence from a customer system.
          </p>
        </section>
        <section>
          <h2>No operational authorization</h2>
          <p>
            Website content and the sample tour do not authorize a production operation. Real Kordex
            deployments enforce authentication, organization authorization, signed operation
            controls, and local safety boundaries as configured in the product.
          </p>
        </section>
        <section>
          <h2>Customer agreements</h2>
          <p>
            Use the applicable written customer agreement and deployment documentation for any
            product use. This website page does not establish service availability, security
            certification, support coverage, or production qualification.
          </p>
        </section>
      </article>
    </>
  );
}
