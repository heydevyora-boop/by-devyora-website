import { GlobalSettingsRepository } from "@/lib/repositories/global-settings.repository";

/**
 * Sends the "product requirement" notification email via the Resend API
 * (plain fetch — no SDK dependency needed for one endpoint).
 *
 * Silently no-ops without RESEND_API_KEY set, so local/dev environments
 * that haven't configured it don't crash the form — the enquiry is still
 * saved to the database either way (see requirement.actions.ts).
 */
export async function sendRequirementEmail(input: {
  name: string;
  email: string;
  phone: string;
  requirements: string;
  source: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("sendRequirementEmail: RESEND_API_KEY not set — skipping email notification.");
    return;
  }

  const settings = await GlobalSettingsRepository.get();

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "By Devyora Website <onboarding@resend.dev>",
      to: [settings.email],
      reply_to: input.email,
      subject: `New requirement — ${input.source}`,
      text: [
        `New project requirement submitted on bydevyora.com`,
        ``,
        `Page: ${input.source}`,
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Phone: ${input.phone}`,
        ``,
        `Requirements:`,
        input.requirements,
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend API error ${res.status}: ${body}`);
  }
}
