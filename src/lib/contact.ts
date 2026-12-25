const defaultContactEmail = "kordex.fleet.platform@gmail.com";
const configuredEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

export const contactEmail =
  configuredEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configuredEmail)
    ? configuredEmail
    : defaultContactEmail;

export type ContactDeliveryConfig =
  { mode: "service"; endpoint: string } | { mode: "email"; reason: "unconfigured" | "invalid" };

export function resolveContactDeliveryConfig(
  rawEndpoint: string | undefined,
): ContactDeliveryConfig {
  const endpoint = rawEndpoint?.trim();
  if (!endpoint) return { mode: "email", reason: "unconfigured" };

  try {
    const parsed = new URL(endpoint);
    if (
      parsed.protocol !== "https:" ||
      parsed.username ||
      parsed.password ||
      parsed.search ||
      parsed.hash
    ) {
      return { mode: "email", reason: "invalid" };
    }
    return { mode: "service", endpoint: parsed.toString() };
  } catch {
    return { mode: "email", reason: "invalid" };
  }
}

export function getContactDeliveryConfig(): ContactDeliveryConfig {
  return resolveContactDeliveryConfig(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT);
}

export type ContactDraftFields = {
  name: string;
  email: string;
  organization: string;
  role: string;
  infrastructureSize: string;
  environment: string;
  inquiry: string;
  message: string;
};

export type ContactSubmissionFailureKind = "http-error" | "unknown";

export class ContactSubmissionError extends Error {
  readonly kind: ContactSubmissionFailureKind;

  constructor(kind: ContactSubmissionFailureKind) {
    super(
      kind === "http-error"
        ? "The contact service returned an error response."
        : "The contact service outcome could not be determined.",
    );
    this.name = "ContactSubmissionError";
    this.kind = kind;
  }
}

export function createContactDraft(email: string, fields: ContactDraftFields): string {
  const subject = `KORDEX ${fields.inquiry} request`;
  const body = [
    `Name: ${fields.name}`,
    `Work email: ${fields.email}`,
    `Organization: ${fields.organization}`,
    `Role: ${fields.role}`,
    `Approximate infrastructure size: ${fields.infrastructureSize}`,
    `Deployment environment: ${fields.environment}`,
    `Inquiry category: ${fields.inquiry}`,
    "",
    fields.message || "No additional message provided.",
  ].join("\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitContactRequest(
  endpoint: string,
  fields: ContactDraftFields,
  fetcher: typeof fetch = fetch,
): Promise<void> {
  let response: Response;
  try {
    response = await fetcher(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
      credentials: "omit",
      redirect: "error",
    });
  } catch {
    throw new ContactSubmissionError("unknown");
  }
  if (!response.ok) throw new ContactSubmissionError("http-error");
}
