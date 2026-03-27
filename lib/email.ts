type SendCompanyEmailParams = {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

const RESEND_API_URL = "https://api.resend.com/emails";

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getRequiredEnv(name: "RESEND_API_KEY" | "COMPANY_INBOX_EMAIL" | "FROM_EMAIL"): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export async function sendCompanyEmail({
  subject,
  html,
  text,
  replyTo,
}: SendCompanyEmailParams): Promise<void> {
  const apiKey = getRequiredEnv("RESEND_API_KEY");
  const to = getRequiredEnv("COMPANY_INBOX_EMAIL");
  const from = getRequiredEnv("FROM_EMAIL");

  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
      text,
      reply_to: replyTo,
    }),
  });

  if (!response.ok) {
    let detail = "Unknown email provider error";
    try {
      const data = (await response.json()) as { message?: string; error?: string };
      detail = data.message || data.error || detail;
    } catch {
      // Keep fallback detail.
    }

    throw new Error(`Failed to send email: ${detail}`);
  }
}
