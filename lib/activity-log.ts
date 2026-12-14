import { prisma } from "@/lib/prisma";

type LogActivityInput = {
  actorId?: string | null;
  actorName: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  summary: string;
};

/**
 * Records one audit-trail entry (Part 18). Always call this AFTER the real
 * write has succeeded, and never let it block or fail the caller: a logging
 * hiccup must not turn a successful save into a reported failure.
 */
export async function logActivity(input: LogActivityInput): Promise<void> {
  try {
    await prisma.activityLog.create({
      data: {
        actorId: input.actorId ?? null,
        actorName: input.actorName,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        summary: input.summary,
      },
    });
  } catch (err) {
    console.error("logActivity failed:", err);
  }
}
