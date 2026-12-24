import { ArrowUpRight, BookOpen, Boxes, MessagesSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageHero } from "@/components/marketing";
import { contactEmail, getContactDeliveryConfig } from "@/lib/contact";

export const metadata = {
  title: "Contact",
  description:
    "Contact KORDEX for general inquiries, Community feedback, technical questions, Enterprise evaluation, or partnership inquiries.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};
const topics = [
  {
    icon: MessagesSquare,
    title: "General inquiry",
    text: "Ask a question about KORDEX or the public project.",
  },
  {
    icon: Boxes,
    title: "Community feedback",
    text: "Share feedback about Community development and documentation.",
  },
  {
    icon: BookOpen,
    title: "Technical questions",
    text: "Ask about architecture, supported workflows, or product maturity.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise evaluation",
    text: "Discuss governance and deployment requirements. Enterprise is not generally available.",
  },
  {
    icon: Boxes,
    title: "Partnership inquiry",
    text: "Contact the team about a potential technical or community partnership.",
  },
];

export default function ContactPage() {
  const delivery = getContactDeliveryConfig();

  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="Choose the conversation that fits."
        description="Send a general question, Community feedback, technical question, Enterprise evaluation inquiry, or partnership note."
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
            <p>
              Share only the context needed for your question. No response time or Enterprise sales
              process is promised.
            </p>
          </div>
          <ContactForm delivery={delivery} fallbackEmail={contactEmail} />
          <div className="contact-config-note" aria-live="polite">
            {delivery.mode === "service"
              ? "The form sends these fields directly to the configured HTTPS contact service. A successful response confirms service acceptance only."
              : delivery.reason === "invalid"
                ? "No contact endpoint is being used because its configuration is not a safe public HTTPS URL. The form prepares an email draft instead."
                : "No contact service is configured on this site. The form prepares an email draft; you must send it from your email app."}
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
