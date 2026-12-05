"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";

export function ContactForm() {
  const [state, setState] = useState<
    "idle" | "sending" | "sent" | "failed" | "handoff" | "unconfigured"
  >("idle");
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    if (!endpoint) {
      const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
      if (!contactEmail) {
        setState("unconfigured");
        setNotice("No contact destination is configured. Your message was not sent.");
        return;
      }
      const subject = `Kordex ${String(values.inquiry)} request`;
      const body = [
        `Name: ${String(values.name)}`,
        `Work email: ${String(values.email)}`,
        `Inquiry: ${String(values.inquiry)}`,
        "",
        String(values.message),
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
        What would you like to discuss?
        <select required name="inquiry" defaultValue="">
          <option value="" disabled>
            Select an inquiry type
          </option>
          <option>Technical evaluation</option>
          <option>Enterprise deployment</option>
          <option>Pilot program</option>
          <option>General question</option>
        </select>
      </label>
      <label>
        Message
        <textarea
          required
          name="message"
          rows={5}
          minLength={20}
          maxLength={5000}
          placeholder="Share a little context about your infrastructure or evaluation."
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
