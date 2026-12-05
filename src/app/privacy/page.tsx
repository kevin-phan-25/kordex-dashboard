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
            With <code>NEXT_PUBLIC_CONTACT_ENDPOINT</code> configured, the form sends the submitted
            name, email, inquiry type, and message as JSON to that endpoint. When the endpoint is
            unset, submission opens a prepared message to kordex.fleet.platform@gmail.com (or the
            address configured with <code>NEXT_PUBLIC_CONTACT_EMAIL</code>) in the visitor&apos;s
            email application; the visitor sends it themselves. The website does not receive that
            email. The endpoint operator and visitor&apos;s email provider determine how submitted
            information is handled and retained.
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
