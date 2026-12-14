import { cache } from "react";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { UpdateAboutContentInput } from "@/lib/validations/about";

const INTRO_ID = "default";

// Mirrors the hero heading/description that used to be hardcoded directly
// in app/(site)/about/page.tsx, so the public page looks identical until an
// admin actually edits it.
const INTRO_FALLBACK = {
  heading: "Materials, made\nby hand and drawing",
  description:
    "Since 2008, By Devyora has manufactured architectural materials — GRC, FRP, terracotta and composite systems — for facades, thresholds and landscapes across India.",
} as const;

const VALUES_FALLBACK = [
  { title: "Precision", description: "± 2mm tolerance is our standard. We measure every piece before it leaves the factory.", order: 0 },
  { title: "Craft", description: "Machines cut the mould; hands finish the surface. Skilled craftsmen at every stage.", order: 1 },
  { title: "Collaboration", description: "We work alongside architects from first sketch to site installation.", order: 2 },
  { title: "Integrity", description: "Honest specifications, tested materials, certified results. No shortcuts.", order: 3 },
];

const TIMELINE_FALLBACK = [
  { year: "2008", event: "Founded in Bhopal with a single GRC production bay.", order: 0 },
  { year: "2012", event: "Added FRP and terracotta lines, expanding the manufacturing range beyond GRC.", order: 1 },
  { year: "2016", event: "Expanded to 50,000 sq ft. Introduced WPC and composite railing systems.", order: 2 },
  { year: "2019", event: "ISO 9001 and ISO 14001 certified. Crossed 300 projects delivered.", order: 3 },
  { year: "2022", event: "Launched the architectural jali and screen division.", order: 4 },
  { year: "2026", event: "500+ projects completed. Eleven material systems in production.", order: 5 },
];

const LEADERS_FALLBACK = [
  { name: "Rajesh Kumar", role: "Founder & Managing Director", bio: "Nearly two decades in architectural manufacturing. Established By Devyora's first GRC production line in 2008.", order: 0 },
  { name: "Anita Sharma", role: "Head of Design", bio: "Formerly with Studio Lotus. Leads the technical design team, translating architects' drawings into production-ready specifications.", order: 1 },
  { name: "Vikram Singh", role: "Director of Operations", bio: "Oversees the integrated facility and supply chain, ensuring on-time delivery to project sites across the country.", order: 2 },
];

export class AboutRepository {
  // Singleton row, lazily seeded — same race-safe pattern as
  // GlobalSettingsRepository: under parallel static-page generation, if two
  // requests both find the row missing, only one `create()` wins; the other
  // catches the unique-constraint conflict and re-reads instead of crashing.
  static getIntro = cache(async () => {
    const existing = await prisma.aboutIntro.findUnique({ where: { id: INTRO_ID } });
    if (existing) return existing;
    try {
      return await prisma.aboutIntro.create({ data: { id: INTRO_ID, ...INTRO_FALLBACK } });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
        const winner = await prisma.aboutIntro.findUnique({ where: { id: INTRO_ID } });
        if (winner) return winner;
      }
      throw err;
    }
  });

  // Read-only lists with an in-memory fallback if empty — no lazy writes, so
  // there's no create-race to worry about here at all.
  static findValues = cache(async () => {
    const rows = await prisma.aboutValue.findMany({ orderBy: { order: "asc" } });
    return rows.length > 0 ? rows : VALUES_FALLBACK.map((v, i) => ({ id: `default-value-${i}`, ...v }));
  });

  static findTimeline = cache(async () => {
    const rows = await prisma.aboutTimelineEntry.findMany({ orderBy: { order: "asc" } });
    return rows.length > 0 ? rows : TIMELINE_FALLBACK.map((t, i) => ({ id: `default-timeline-${i}`, ...t }));
  });

  static findLeaders = cache(async () => {
    const rows = await prisma.aboutLeader.findMany({ orderBy: { order: "asc" } });
    return rows.length > 0 ? rows : LEADERS_FALLBACK.map((l, i) => ({ id: `default-leader-${i}`, ...l }));
  });

  // Used by the admin form, which always needs the *actual* saved rows (even
  // if empty) rather than the public-facing fallback.
  static async findAllForEditing() {
    const [intro, values, timeline, leaders] = await Promise.all([
      AboutRepository.getIntro(),
      prisma.aboutValue.findMany({ orderBy: { order: "asc" } }),
      prisma.aboutTimelineEntry.findMany({ orderBy: { order: "asc" } }),
      prisma.aboutLeader.findMany({ orderBy: { order: "asc" } }),
    ]);
    return { intro, values, timeline, leaders };
  }

  // Replaces everything atomically in one transaction.
  static async replaceAll(data: UpdateAboutContentInput) {
    await prisma.$transaction([
      prisma.aboutIntro.upsert({
        where: { id: INTRO_ID },
        create: { id: INTRO_ID, heading: data.heading, description: data.description },
        update: { heading: data.heading, description: data.description },
      }),
      prisma.aboutValue.deleteMany({}),
      prisma.aboutValue.createMany({ data: data.values }),
      prisma.aboutTimelineEntry.deleteMany({}),
      prisma.aboutTimelineEntry.createMany({ data: data.timeline }),
      prisma.aboutLeader.deleteMany({}),
      prisma.aboutLeader.createMany({ data: data.leaders }),
    ]);
  }
}
