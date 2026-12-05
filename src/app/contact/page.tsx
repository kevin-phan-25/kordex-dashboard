import { ArrowUpRight, BookOpen, Boxes, MessagesSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageHero } from "@/components/marketing";

export const metadata = {
  title: "Contact",
  description:
    "Contact the Kordex team about a technical evaluation, enterprise deployment, pilot program, or general question.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};
const topics = [
  {
    icon: Boxes,
    title: "Technical evaluation",
    text: "Discuss a workflow, architecture boundary, or qualification question.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise deployment",
    text: "Review self-managed, private network, and deployment-specific requirements.",
  },
  {
    icon: MessagesSquare,
    title: "Pilot program",
    text: "Share the infrastructure context and outcomes you want to evaluate.",
  },
];

export default function ContactPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="Talk through your infrastructure operations."
        description="Share what you are evaluating, and the Kordex team can help you review architecture, deployment, and product maturity."
      />
      <section className="shell contact-layout">
        <div className="contact-context">
          <span className="eyebrow-text">INQUIRIES</span>
          {topics.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <span>
                <Icon size={17} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </article>
          ))}
          <div className="contact-docs">
            <BookOpen size={16} />
            <div>
              <b>Looking for technical details?</b>
              <p>Browse the documentation and product maturity record.</p>
              <Link href="/docs">
                Explore documentation
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
        <div className="contact-form-card">
          <div>
            <Eyebrow>GET IN TOUCH</Eyebrow>
            <h2>Send an inquiry</h2>
            <p>Share what you want to evaluate. We will make the delivery method clear.</p>
          </div>
          <ContactForm />
          <div className="contact-config-note">
            {contactEndpoint
              ? "Your inquiry is sent through the configured contact service."
              : contactEmail
                ? "Submitting opens your default email application. Send the prepared message there to complete your inquiry."
                : "Contact delivery is not configured yet. Set NEXT_PUBLIC_CONTACT_ENDPOINT or NEXT_PUBLIC_CONTACT_EMAIL before inviting visitors to submit."}
          </div>
          {contactEmail && (
            <p className="contact-direct-email">
              Prefer email? <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
