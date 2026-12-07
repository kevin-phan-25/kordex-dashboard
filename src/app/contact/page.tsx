import { ArrowUpRight, BookOpen, Boxes, MessagesSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageHero } from "@/components/marketing";
import { contactEmail } from "@/lib/contact";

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
  const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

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
              Share enough context for the right person to respond. We will make delivery clear.
            </p>
          </div>
          <ContactForm />
          <div className="contact-config-note">
            {contactEndpoint
              ? "Your inquiry is sent through the configured contact service."
              : "Submitting opens your default email application. Send the prepared message there to complete your inquiry."}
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
