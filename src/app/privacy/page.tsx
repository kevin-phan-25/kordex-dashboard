import { PageHero } from "@/components/marketing";

export const metadata = {
  title: "Privacy",
  description:
    "How the Kordex Fleet Platform website and isolated product tour handle information.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY"
        title="Privacy and website data."
        description="A plain-language description of the behavior implemented in this website. Deployment-specific hosting and contact integrations may have their own data practices."
      />
      <article className="shell policy-content">
        <div className="policy-updated">Website behavior · reviewed November 2026</div>
        <section>
          <h2>Product tour</h2>
          <p>
            The interactive product tour uses fictional sample values in the visitor&apos;s browser.
            It does not connect to Kordex services or live infrastructure, and its simulated
            interactions are not persisted by this site.
          </p>
        </section>
        <section>
          <h2>Contact form</h2>
          <p>
            The contact form does not send or store a message unless{" "}
            <code>NEXT_PUBLIC_CONTACT_ENDPOINT</code> is configured. When configured, submitted
            name, email, inquiry type, and message are sent as JSON to that endpoint. The endpoint
            operator determines how submitted information is handled and retained.
          </p>
          <p>
            Do not submit credentials, private keys, enrollment tokens, or sensitive infrastructure
            information.
          </p>
        </section>
        <section>
          <h2>Analytics and cookies</h2>
          <p>
            This website does not implement analytics or advertising trackers. The public marketing
            site does not create a login session. Hosting providers may process request metadata
            according to their own configuration and policies.
          </p>
        </section>
        <section>
          <h2>Deployment changes</h2>
          <p>
            Before publishing with a contact endpoint, analytics, or additional integrations, update
            this page to describe the actual service, data handling, and retention. The site owner
            is responsible for deployment-specific disclosures.
          </p>
        </section>
      </article>
    </>
  );
}
