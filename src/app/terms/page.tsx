import Link from "next/link";
import { PageHero } from "@/components/marketing";
import { PolicyNavigation } from "@/components/policy-navigation";

export const metadata = {
  title: "Terms",
  description: "Scope and limitations of the public KORDEX website and its fictional product tour.",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms" },
};

const sections = [
  { href: "#website-information", label: "Website information" },
  { href: "#sample-tour", label: "Sample product tour" },
  { href: "#operations", label: "Operational boundaries" },
  { href: "#product-terms", label: "Product terms" },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="TERMS AND SCOPE"
        title="Website information and demonstration limits."
        description="This page describes the public KORDEX website. It is not a product subscription, customer deployment, support, or service-level agreement."
      />
      <article className="shell policy-layout">
        <PolicyNavigation items={sections} />
        <div className="policy-content">
          <p className="policy-updated">Website scope reviewed December 24, 2026</p>
          <section id="website-information">
            <h2>Website information</h2>
            <p>
              Product descriptions summarize the project’s implementation and current public
              qualification record. Capabilities and qualification status can change. Review the
              <Link href="/docs"> documentation</Link> and{" "}
              <Link href="/roadmap">status record</Link>
              before making deployment decisions.
            </p>
          </section>
          <section id="sample-tour">
            <h2>Sample product tour</h2>
            <p>
              The interactive tour uses fictional organization, cluster, node, and campaign data in
              the browser. It does not access infrastructure, create real approvals, or provide
              customer or qualification evidence.
            </p>
          </section>
          <section id="operations">
            <h2>Operational boundaries</h2>
            <p>
              Website text and the sample tour do not authorize an infrastructure operation. Actual
              product use depends on its configured authentication, API authorization, signed
              operation controls, local safety checks, and the target environment’s qualification.
            </p>
          </section>
          <section id="product-terms">
            <h2>Product terms are not established here</h2>
            <p>
              This page does not grant a product license or define a contracting entity, governing
              law, warranty, support commitment, price, service level, or customer data-retention
              period. Any future commercial offer requires separate terms approved by the project
              owner and legal counsel. No trial or Enterprise purchase is offered through this
              website.
            </p>
            <p>
              See the <Link href="/privacy">website privacy notice</Link> or{" "}
              <Link href="/contact">contact the project</Link> with a question about this page.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
