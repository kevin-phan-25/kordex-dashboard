import Link from "next/link";
import { PageHero } from "@/components/marketing";
import { PolicyNavigation } from "@/components/policy-navigation";
import { contactEmail, getContactDeliveryConfig } from "@/lib/contact";

export const metadata = {
  title: "Privacy",
  description:
    "How the KORDEX public website, contact options, owner-only Website Studio, and sample tour handle information.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};

const sections = [
  { href: "#contact-data", label: "Contact data" },
  { href: "#product-tour", label: "Product tour" },
  { href: "#website-studio", label: "Website Studio" },
  { href: "#hosting", label: "Hosting and analytics" },
  { href: "#scope", label: "Scope and questions" },
];

export default function PrivacyPage() {
  const delivery = getContactDeliveryConfig();

  return (
    <>
      <PageHero
        eyebrow="PRIVACY"
        title="What this website does with information."
        description="This notice describes the public KORDEX website and its fictional product tour. A customer-operated KORDEX deployment has separate data flows and responsibilities."
      />
      <article className="shell policy-layout">
        <PolicyNavigation items={sections} />
        <div className="policy-content">
          <p className="policy-updated">Website notice reviewed December 24, 2026</p>
          <section id="contact-data">
            <h2>Contact data</h2>
            {delivery.mode === "service" ? (
              <>
                <p>
                  This build sends the submitted fields directly from your browser to the configured
                  HTTPS contact service: name, email, organization, role, approximate infrastructure
                  size, deployment environment, inquiry category, and message. A successful response
                  means that service accepted the request; it does not confirm email delivery or a
                  reply.
                </p>
                <p>
                  The endpoint operator and any mail provider it uses control processing and
                  retention after acceptance. This website does not operate a contact database. Do
                  not include credentials, private keys, enrollment tokens, or sensitive
                  infrastructure details.
                </p>
              </>
            ) : (
              <>
                <p>
                  {delivery.reason === "invalid"
                    ? "This build does not use the configured contact endpoint because it is not a safe public HTTPS URL."
                    : "This build has no configured contact service."}{" "}
                  The form prepares an email draft with the fields you entered, but the website does
                  not send it. Choose the prepared-email link and send it yourself from your email
                  app. You can also email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>{" "}
                  directly.
                </p>
                <p>
                  If you send an email, your email provider and the destination mailbox process it.
                  This website does not set a retention period for messages received at the project
                  mailbox. Do not include credentials, private keys, enrollment tokens, or sensitive
                  infrastructure details.
                </p>
              </>
            )}
          </section>
          <section id="product-tour">
            <h2>Product tour</h2>
            <p>
              The tour runs with fictional sample values in your browser. It does not contact KORDEX
              services or live infrastructure, and its simulated interactions are not saved by this
              site.
            </p>
          </section>
          <section id="website-studio">
            <h2>Website Studio</h2>
            <p>
              Public marketing pages do not offer visitor accounts. The separate owner-only Website
              Studio uses GitHub OAuth when its authentication configuration is enabled; access is
              otherwise denied. GitHub and the hosting provider may process information needed for
              that sign-in flow. This is website publishing access, not KORDEX fleet access.
            </p>
          </section>
          <section id="hosting">
            <h2>Hosting and analytics</h2>
            <p>
              The public site does not implement analytics or advertising trackers. The hosting
              provider may process request and diagnostic metadata under the deployment’s
              configuration and its own terms. This notice does not claim a hosting-log retention
              period.
            </p>
          </section>
          <section id="scope">
            <h2>Scope and questions</h2>
            <p>
              This page is a plain-language website notice, not a product data-processing agreement
              or a full customer privacy schedule. Deployment-specific integrations can change data
              flows; review the current contact and hosting configuration before publishing a
              change.
            </p>
            <p>
              Read the <Link href="/terms">website and demonstration scope</Link>, or use the{" "}
              <Link href="/contact">contact page</Link> for a question about this website.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
