import { prisma } from "@/lib/prisma";

export class ActivityLogRepository {
  static async findPaginated({ page, perPage }: { page: number; perPage: number }) {
    const [items, total] = await Promise.all([
      prisma.activityLog.findMany({
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * perPage,
        take: perPage,
      }),
      prisma.activityLog.count(),
    ]);
    return {
      items,
      total,
      page,
      perPage,
      totalPages: Math.max(1, Math.ceil(total / perPage)),
    };
  }
}
