import { prisma } from "@/lib/prisma";
import type { ConfirmUploadInput, MediaListQuery, UpdateAssetAltInput } from "@/lib/validations/media";
import type { Prisma } from "@prisma/client";

export class MediaRepository {
  static async findPaginated(query: MediaListQuery) {
    const where: Prisma.AssetWhereInput = {
      resourceType: query.resourceType,
      ...(query.missingAltOnly ? { OR: [{ alt: null }, { alt: "" }] } : {}),
      ...(query.q
        ? { OR: [{ name: { contains: query.q, mode: "insensitive" } }, { alt: { contains: query.q, mode: "insensitive" } }] }
        : {}),
    };

    const [items, total] = await Promise.all([
      prisma.asset.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (query.page - 1) * query.perPage,
        take: query.perPage,
      }),
      prisma.asset.count({ where }),
    ]);

    return {
      items,
      total,
      page: query.page,
      perPage: query.perPage,
      totalPages: Math.max(1, Math.ceil(total / query.perPage)),
    };
  }

  static async findById(id: string) {
    return prisma.asset.findUnique({ where: { id } });
  }

  static async create(data: ConfirmUploadInput, uploadedById: string | null) {
    return prisma.asset.create({ data: { ...data, uploadedById } });
  }

  static async updateAlt(data: UpdateAssetAltInput) {
    return prisma.asset.update({ where: { id: data.id }, data: { alt: data.alt } });
  }

  static async delete(id: string) {
    return prisma.asset.delete({ where: { id } });
  }

  /** For dashboard/library stat chips: how many images are missing alt text. */
  static async countMissingAlt() {
    return prisma.asset.count({ where: { resourceType: "IMAGE", OR: [{ alt: null }, { alt: "" }] } });
  }

  // --- Usage tracking --------------------------------------------------
  // Assets don't have a reverse-relation column anywhere — every
  // image/file URL field across the schema just stores the Cloudinary
  // `url` as a plain string. So "where is this used" is a live scan by
  // URL across every table known to hold one, not a stored index. That
  // keeps this purely read-only and additive: no existing create/update
  // path needs to change to keep an index in sync.
  static async findUsage(url: string) {
    const [materials, materialImages, projects, projectImages, productImages, blogPosts, downloads] = await Promise.all([
      prisma.material.findMany({ where: { heroImage: url }, select: { id: true, name: true, slug: true } }),
      prisma.materialImage.findMany({ where: { url }, select: { material: { select: { name: true, slug: true } } } }),
      prisma.project.findMany({ where: { heroImage: url }, select: { id: true, name: true, slug: true } }),
      prisma.projectImage.findMany({ where: { url }, select: { project: { select: { name: true, slug: true } } } }),
      prisma.productImage.findMany({ where: { url }, select: { product: { select: { name: true, slug: true } } } }),
      prisma.blogPost.findMany({ where: { coverImage: url }, select: { id: true, title: true, slug: true } }),
      prisma.downloadFile.findMany({ where: { fileUrl: url }, select: { id: true, name: true } }),
    ]);

    type UsageRow = { label: string; link?: string };
    const rows: UsageRow[] = [
      ...materials.map((m) => ({ label: `Material hero image — ${m.name}`, link: `/admin/materials/${m.id}` })),
      ...materialImages.map((mi) => ({ label: `Material gallery — ${mi.material.name}` })),
      ...projects.map((p) => ({ label: `Project hero image — ${p.name}`, link: `/admin/projects/${p.id}` })),
      ...projectImages.map((pi) => ({ label: `Project gallery — ${pi.project.name}` })),
      ...productImages.map((pi) => ({ label: `Product gallery — ${pi.product.name}` })),
      ...blogPosts.map((b) => ({ label: `Journal cover image — ${b.title}`, link: `/admin/blog/${b.id}` })),
      ...downloads.map((d) => ({ label: `Download file — ${d.name}` })),
    ];
    return rows;
  }

  /** Replaces every occurrence of `oldUrl` with `newUrl` across every table that can hold one, in one transaction. */
  static async replaceUrlEverywhere(oldUrl: string, newUrl: string) {
    const result = await prisma.$transaction([
      prisma.material.updateMany({ where: { heroImage: oldUrl }, data: { heroImage: newUrl } }),
      prisma.materialImage.updateMany({ where: { url: oldUrl }, data: { url: newUrl } }),
      prisma.project.updateMany({ where: { heroImage: oldUrl }, data: { heroImage: newUrl } }),
      prisma.projectImage.updateMany({ where: { url: oldUrl }, data: { url: newUrl } }),
      prisma.productImage.updateMany({ where: { url: oldUrl }, data: { url: newUrl } }),
      prisma.blogPost.updateMany({ where: { coverImage: oldUrl }, data: { coverImage: newUrl } }),
      prisma.downloadFile.updateMany({ where: { fileUrl: oldUrl }, data: { fileUrl: newUrl } }),
    ]);
    return result.reduce((sum, r) => sum + r.count, 0);
  }
}
