"use server";

import { createRequirementSchema, createHeroQuickEnquirySchema } from "@/lib/validations/enquiry";
import { EnquiryRepository } from "@/lib/repositories/enquiry.repository";
import { sendRequirementEmail } from "@/lib/email";
import type { ActionState } from "./enquiry.actions";

/**
 * Submits the "Bring your drawing to life" requirement form that appears on
 * every material and product page (components/site/requirement-form.tsx).
 *
 * Saves the enquiry to the same Enquiry table the admin CRM reads (so it's
 * never lost even if the email below fails), then emails a notification to
 * info@devyora.com. The two are independent on purpose: a saved enquiry the
 * team can see in /admin/enquiries always wins over a best-effort email.
 */
export async function submitRequirement(
  _prevState: ActionState | null,
  formData: FormData
): Promise<ActionState<{ id: string }>> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    requirements: formData.get("requirements"),
    source: formData.get("source") || "website",
  };

  const parsed = createRequirementSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { name, email, phone, requirements, source } = parsed.data;
  const [firstName, ...rest] = name.trim().split(/\s+/);
  const lastName = rest.join(" ") || "-";

  let enquiryId: string;
  try {
    const enquiry = await EnquiryRepository.create({
      type: "GENERAL",
      firstName,
      lastName,
      email,
      phone,
      message: requirements,
      productsInterested: [],
      source,
    });
    enquiryId = enquiry.id;
  } catch (err) {
    console.error("submitRequirement: failed to save enquiry:", err);
    return { ok: false, error: "Something went wrong. Please try again." };
  }

  try {
    await sendRequirementEmail({ name, email, phone, requirements, source });
  } catch (err) {
    console.error("submitRequirement: failed to send email notification:", err);
  }

  return { ok: true, data: { id: enquiryId } };
}

/**
 * Submits the compact "Start Your Project" card on the GRC/FRP hero landing
 * (components/site/hero-enquiry-form.tsx) — no phone field, by design, so
 * this is a separate (3-field) schema rather than reusing submitRequirement
 * and faking a phone number. Same DB table and same email notification.
 */
export async function submitHeroQuickEnquiry(
  _prevState: ActionState | null,
  formData: FormData
): Promise<ActionState<{ id: string }>> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    requirements: formData.get("requirements"),
    source: formData.get("source") || "website",
  };

  const parsed = createHeroQuickEnquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { name, email, requirements, source } = parsed.data;
  const [firstName, ...rest] = name.trim().split(/\s+/);
  const lastName = rest.join(" ") || "-";

  let enquiryId: string;
  try {
    const enquiry = await EnquiryRepository.create({
      type: "GENERAL",
      firstName,
      lastName,
      email,
      phone: "-",
      message: requirements,
      productsInterested: [],
      source,
    });
    enquiryId = enquiry.id;
  } catch (err) {
    console.error("submitHeroQuickEnquiry: failed to save enquiry:", err);
    return { ok: false, error: "Something went wrong. Please try again." };
  }

  try {
    await sendRequirementEmail({ name, email, phone: "Not collected (quick form)", requirements, source });
  } catch (err) {
    console.error("submitHeroQuickEnquiry: failed to send email notification:", err);
  }

  return { ok: true, data: { id: enquiryId } };
}
