import { prisma } from "@/lib/prisma";
import type { UpsertLocationContentInput } from "@/lib/validations/location-content";

export class DuplicateLocationOverrideError extends Error {
  constructor(message = "An override for this exact material/application/location combination already exists.") {
    super(message);
    this.name = "DuplicateLocationOverrideError";
  }
}

export class LocationContentRepository {
  static async findAll() {
    return prisma.locationContentOverride.findMany({ orderBy: { updatedAt: "desc" } });
  }

  static async findById(id: string) {
    return prisma.locationContentOverride.findUnique({ where: { id } });
  }

  static async upsert(data: UpsertLocationContentInput) {
    const normalized = normalize(data);
    if (data.id) {
      return prisma.locationContentOverride.update({ where: { id: data.id }, data: normalized });
    }

    // The DB's @@unique([materialSlug, applicationSlug, locationSlug]) does
    // NOT catch duplicates where applicationSlug/locationSlug are both
    // null — SQL treats NULL as distinct from NULL, so Postgres' unique
    // index silently allows unlimited "shared default" rows for the same
    // material. Check explicitly first.
    const applicationSlug = data.applicationSlug || null;
    const locationSlug = data.locationSlug || null;
    const existing = await prisma.locationContentOverride.findFirst({
      where: { materialSlug: data.materialSlug, applicationSlug, locationSlug },
    });
    if (existing) {
      throw new DuplicateLocationOverrideError();
    }

    return prisma.locationContentOverride.create({
      data: { materialSlug: data.materialSlug, applicationSlug, locationSlug, ...normalized },
    });
  }

  static async delete(id: string) {
    return prisma.locationContentOverride.delete({ where: { id } });
  }
}

function normalize(data: Partial<UpsertLocationContentInput>) {
  return {
    title: data.title || null,
    description: data.description || null,
    seoTitle: data.seoTitle || null,
    seoDescription: data.seoDescription || null,
  };
}
