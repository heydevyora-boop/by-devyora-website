import { prisma } from "@/lib/prisma";
import type { RevisionEntityType } from "@/lib/revisions";

export class RevisionRepository {
  /** Most recent revisions across every entity, for the /admin/revisions overview. */
  static async findRecent(limit = 50) {
    return prisma.contentRevision.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  }

  static async findById(id: string) {
    return prisma.contentRevision.findUnique({ where: { id } });
  }

  /** Full history for one record, newest first — the detail/compare view. */
  static async findForEntity(entityType: RevisionEntityType, entityId: string) {
    return prisma.contentRevision.findMany({
      where: { entityType, entityId },
      orderBy: { createdAt: "desc" },
    });
  }
}
