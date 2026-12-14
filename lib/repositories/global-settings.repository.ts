import { cache } from "react";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { UpdateGlobalSettingsInput } from "@/lib/validations/global-settings";
import type { UpdateBrandingInput } from "@/lib/validations/branding";

const SETTINGS_ID = "default";

// The values the site shipped with before this setting existed — used only
// to seed the one settings row the first time it's read, so nothing visibly
// changes until an admin actually edits it from /admin/contact-settings.
const FALLBACK_DEFAULTS = {
  primaryPhone: "+91 6356 535 315",
  whatsappNumber: "+91 6356 535 315",
  secondaryPhone: null,
  email: "info@devyora.com",
  address: "Bhopal, Madhya Pradesh, India",
  facebookUrl: null,
  instagramUrl: null,
  linkedinUrl: null,
  youtubeUrl: null,
} as const;

export class GlobalSettingsRepository {
  /**
   * Memoized per request — safe to call from both the layout and a page
   * without doubling the DB read. During static generation, thousands of
   * pages can call this concurrently on first run (before the row exists);
   * if two of them both try to create it, the loser's create() collides on
   * the unique id instead of crashing the build — it just re-reads the row
   * the winner created.
   */
  static get = cache(async () => {
    const existing = await prisma.globalSetting.findUnique({ where: { id: SETTINGS_ID } });
    if (existing) return existing;
    try {
      return await prisma.globalSetting.create({ data: { id: SETTINGS_ID, ...FALLBACK_DEFAULTS } });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
        const winner = await prisma.globalSetting.findUnique({ where: { id: SETTINGS_ID } });
        if (winner) return winner;
      }
      throw err;
    }
  });

  static async update(data: UpdateGlobalSettingsInput) {
    return prisma.globalSetting.upsert({
      where: { id: SETTINGS_ID },
      create: { id: SETTINGS_ID, ...FALLBACK_DEFAULTS, ...normalize(data) },
      update: normalize(data),
    });
  }

  /**
   * Branding fields only (Priority 2 — Global Website Settings). Stored
   * here, admin-manageable from /admin/settings, but NOT yet read by any
   * public-facing file: wiring these into the rendered <title>/favicon/OG
   * tags would mean editing lib/seo.ts and app/layout.tsx, which are
   * protected public files under the current mandate. See the final
   * report's "blocked" section.
   */
  static async updateBranding(data: UpdateBrandingInput) {
    return prisma.globalSetting.upsert({
      where: { id: SETTINGS_ID },
      create: { id: SETTINGS_ID, ...FALLBACK_DEFAULTS, ...normalizeBranding(data) },
      update: normalizeBranding(data),
    });
  }
}

function normalizeBranding(data: UpdateBrandingInput) {
  return {
    siteName: data.siteName || null,
    logoAssetUrl: data.logoAssetUrl || null,
    faviconAssetUrl: data.faviconAssetUrl || null,
    defaultOgTitle: data.defaultOgTitle || null,
    defaultOgDescription: data.defaultOgDescription || null,
    defaultOgImageUrl: data.defaultOgImageUrl || null,
  };
}

/**
 * Several long-form CTA/description sentences in lib/material-content.ts and
 * lib/product-type-content.ts were originally written with the phone number
 * baked directly into the copy (e.g. "Call or WhatsApp +91 6356 535 315
 * to discuss basins."). Rather than rewrite that copy into templates, this
 * swaps the old literal for the live one at render time, so admin-edited numbers
 * show up everywhere without touching the surrounding sentence.
 */
export function withLivePhone(text: string, phone: string): string {
  return text.replaceAll(FALLBACK_DEFAULTS.primaryPhone, phone);
}

// Empty-string optional fields from the form become null, not "" — keeps the
// "unset" representation consistent for callers checking `?? fallback`.
function normalize(data: UpdateGlobalSettingsInput) {
  return {
    primaryPhone: data.primaryPhone,
    whatsappNumber: data.whatsappNumber || null,
    secondaryPhone: data.secondaryPhone || null,
    email: data.email,
    address: data.address,
    facebookUrl: data.facebookUrl || null,
    instagramUrl: data.instagramUrl || null,
    linkedinUrl: data.linkedinUrl || null,
    youtubeUrl: data.youtubeUrl || null,
  };
}
