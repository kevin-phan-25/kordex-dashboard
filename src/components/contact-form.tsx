"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { contactEmail } from "@/lib/contact";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed" | "handoff">("idle");
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    if (!endpoint) {
      const subject = `Kordex ${String(values.inquiry)} request`;
      const body = [
        `Name: ${String(values.name)}`,
        `Work email: ${String(values.email)}`,
        `Organization: ${String(values.organization)}`,
        `Role: ${String(values.role)}`,
        `Approximate infrastructure size: ${String(values.infrastructureSize)}`,
        `Deployment environment: ${String(values.environment)}`,
        `Evaluation interest: ${String(values.inquiry)}`,
        "",
        String(values.message || "No additional message provided."),
      ].join("\n");
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setState("handoff");
      setNotice(
        "Your email app should open with this request. Send the email there to contact Kordex.",
      );
      return;
    }
    setState("sending");
    setNotice("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`The contact service returned ${response.status}.`);
      setState("sent");
      setNotice("Your inquiry was sent successfully.");
      form.reset();
    } catch (error) {
      setState("failed");
      setNotice(
        error instanceof Error
          ? `Your inquiry was not sent. ${error.message}`
          : "Your inquiry was not sent. Please try again.",
      );
    }
  }
  return (
    <form className="contact-form" onSubmit={submit}>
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
        Please do not include credentials, private keys, enrollment tokens, or sensitive
        infrastructure details.
      </p>
      <button className="button button-primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? (
          <>
            Sending inquiry <LoaderCircle size={15} className="spin" />
          </>
        ) : (
          <>
            Send inquiry <ArrowRight size={15} />
          </>
        )}
      </button>
      {notice && (
        <div className={`form-notice ${state}`} role="status" aria-live="polite">
          {state === "sent" ? <CircleCheck size={17} /> : <CircleAlert size={17} />}
          {notice}
        </div>
      )}
    </form>
  );
}
