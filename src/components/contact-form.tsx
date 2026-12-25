"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import {
  createContactDraft,
  ContactSubmissionError,
  submitContactRequest,
  type ContactDeliveryConfig,
  type ContactDraftFields,
} from "@/lib/contact";

export function ContactForm({
  delivery,
  fallbackEmail,
}: {
  delivery: ContactDeliveryConfig;
  fallbackEmail: string;
}) {
  const [state, setState] = useState<
    "idle" | "sending" | "accepted" | "http-error" | "unknown" | "handoff"
  >("idle");
  const [draftUrl, setDraftUrl] = useState<string | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const fields: ContactDraftFields = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      organization: String(formData.get("organization") || ""),
      role: String(formData.get("role") || ""),
      infrastructureSize: String(formData.get("infrastructureSize") || ""),
      environment: String(formData.get("environment") || ""),
      inquiry: String(formData.get("inquiry") || ""),
      message: String(formData.get("message") || ""),
    };

    if (delivery.mode === "email") {
      setDraftUrl(createContactDraft(fallbackEmail, fields));
      setState("handoff");
      return;
    }

    setState("sending");
    setDraftUrl(null);
    try {
      await submitContactRequest(delivery.endpoint, fields);
      setState("accepted");
      form.reset();
    } catch (error) {
      setDraftUrl(createContactDraft(fallbackEmail, fields));
      setState(error instanceof ContactSubmissionError ? error.kind : "unknown");
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      onChange={() => {
        if (state !== "idle" && state !== "sending") setState("idle");
        setDraftUrl(null);
      }}
    >
      <div className="form-two-col">
        <label>
          Name
          <input required name="name" autoComplete="name" maxLength={120} />
        </label>
        <label>
          Work email
          <input required type="email" name="email" autoComplete="email" maxLength={254} />
        </label>
      </div>
      <label>
        Organization <span className="form-optional">Optional</span>
        <input name="organization" autoComplete="organization" maxLength={160} />
      </label>
      <div className="form-two-col">
        <label>
          Role <span className="form-optional">Optional</span>
          <select name="role" defaultValue="">
            <option value="" disabled>
              Select your role
            </option>
            <option>Platform engineering</option>
            <option>Site reliability engineering</option>
            <option>Infrastructure engineering</option>
            <option>Security</option>
            <option>Engineering leadership</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Approximate infrastructure size <span className="form-optional">Optional</span>
          <select name="infrastructureSize" defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            <option>Fewer than 10 clusters / under 100 nodes</option>
            <option>10–49 clusters / 100–499 nodes</option>
            <option>50–199 clusters / 500–1,999 nodes</option>
            <option>200+ clusters / 2,000+ nodes</option>
            <option>Not sure / prefer to discuss</option>
          </select>
        </label>
      </div>
      <label>
        Deployment environment <span className="form-optional">Optional</span>
        <select name="environment" defaultValue="">
          <option value="" disabled>
            Select an environment
          </option>
          <option>Self-managed Kubernetes</option>
          <option>Cloud-connected infrastructure</option>
          <option>On-premises data center</option>
          <option>Restricted network</option>
          <option>Disconnected / air-gapped evaluation</option>
          <option>Mixed or other</option>
        </select>
      </label>
      <label>
        Inquiry category
        <select required name="inquiry" defaultValue="">
          <option value="" disabled>
            Select a topic
          </option>
          <option>General inquiry</option>
          <option>Community feedback</option>
          <option>Technical questions</option>
          <option>Enterprise evaluation</option>
          <option>Partnership inquiry</option>
        </select>
      </label>
      <label>
        Message <span className="form-optional">Optional</span>
        <textarea
          name="message"
          rows={5}
          maxLength={5000}
          placeholder="Share any context that may help. Keep sensitive infrastructure details out."
        />
      </label>
      <p className="form-privacy">
        Do not include credentials, private keys, enrollment tokens, or sensitive infrastructure
        details. See the <Link href="/privacy">Privacy notice</Link> for contact data handling.
      </p>
      <button className="button button-primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? (
          <>
            Sending inquiry <LoaderCircle size={15} className="spin" />
          </>
        ) : (
          <>
            {delivery.mode === "service" ? "Send inquiry" : "Prepare email draft"}{" "}
            <ArrowRight size={15} />
          </>
        )}
      </button>
      {state !== "idle" && state !== "sending" && (
        <div
          className={`form-notice ${state}`}
          role={state === "http-error" || state === "unknown" ? "alert" : "status"}
          aria-live={state === "http-error" || state === "unknown" ? "assertive" : "polite"}
        >
          {state === "accepted" ? <CircleCheck size={17} /> : <CircleAlert size={17} />}
          <span>
            {state === "accepted" &&
              "The configured contact service accepted your inquiry. This does not confirm email delivery or a reply."}
            {state === "http-error" &&
              "The contact service returned an error response and did not confirm acceptance. Processing may have occurred. If you email the project, mention this web-form attempt."}
            {state === "unknown" &&
              "We could not determine whether the contact service accepted your inquiry. It may have received the request before the connection failed. If you email the project, mention this web-form attempt."}
            {state === "handoff" &&
              "This website has not sent your inquiry. Open the prepared email and send it from your email app."}
          </span>
        </div>
      )}
      {draftUrl && (
        <a className="contact-draft-link" href={draftUrl}>
          Open prepared email <ArrowRight size={15} aria-hidden="true" />
        </a>
      )}
    </form>
  );
}
