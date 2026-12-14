import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CreatePageInput, UpdatePageInput, CreateBlockInput, UpdateBlockInput } from "@/lib/validations/page-builder";

export class PageRepository {
  static async findAll() {
    return prisma.page.findMany({ orderBy: { updatedAt: "desc" }, include: { _count: { select: { blocks: true } } } });
  }

  static async findById(id: string) {
    return prisma.page.findUnique({ where: { id }, include: { blocks: { orderBy: { order: "asc" } } } });
  }

  static async create(data: CreatePageInput) {
    return prisma.page.create({
      data: {
        title: data.title,
        slug: data.slug,
        template: data.template,
        status: data.status,
        seoTitle: data.seoTitle || null,
        seoDescription: data.seoDescription || null,
      },
    });
  }

  static async update(data: UpdatePageInput) {
    const { id, ...rest } = data;
    return prisma.page.update({ where: { id }, data: normalizePage(rest) });
  }

  static async delete(id: string) {
    return prisma.page.delete({ where: { id } });
  }
}

export class PageBlockRepository {
  static async create(data: CreateBlockInput) {
    const maxOrder = await prisma.pageBlock.aggregate({ where: { pageId: data.pageId }, _max: { order: true } });
    return prisma.pageBlock.create({
      data: {
        pageId: data.pageId,
        type: data.type,
        data: data.data as Prisma.InputJsonValue,
        order: (maxOrder._max.order ?? -1) + 1,
      },
    });
  }

  static async update(data: UpdateBlockInput) {
    const { id, ...rest } = data;
    return prisma.pageBlock.update({
      where: { id },
      data: { ...(rest.type ? { type: rest.type } : {}), ...(rest.data ? { data: rest.data as Prisma.InputJsonValue } : {}) },
    });
  }

  static async delete(id: string) {
    return prisma.pageBlock.delete({ where: { id } });
  }

  /** Swaps this block's `order` with its immediate neighbor in the given direction. */
  static async move(id: string, direction: "up" | "down") {
    const block = await prisma.pageBlock.findUniqueOrThrow({ where: { id } });
    const neighbor = await prisma.pageBlock.findFirst({
      where: { pageId: block.pageId, order: direction === "up" ? { lt: block.order } : { gt: block.order } },
      orderBy: { order: direction === "up" ? "desc" : "asc" },
    });
    if (!neighbor) return block;
    await prisma.$transaction([
      prisma.pageBlock.update({ where: { id: block.id }, data: { order: neighbor.order } }),
      prisma.pageBlock.update({ where: { id: neighbor.id }, data: { order: block.order } }),
    ]);
    return block;
  }
}

function normalizePage(data: Partial<CreatePageInput>) {
  return {
    ...(data.title !== undefined ? { title: data.title } : {}),
    ...(data.slug !== undefined ? { slug: data.slug } : {}),
    ...(data.template !== undefined ? { template: data.template } : {}),
    ...(data.status !== undefined ? { status: data.status } : {}),
    ...(data.seoTitle !== undefined ? { seoTitle: data.seoTitle || null } : {}),
    ...(data.seoDescription !== undefined ? { seoDescription: data.seoDescription || null } : {}),
  };
}
