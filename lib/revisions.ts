import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type RevisionEntityType = "Material" | "Product" | "Project" | "BlogPost";

type RecordRevisionInput = {
  entityType: RevisionEntityType;
  entityId: string;
  data: Record<string, unknown>;
  actorId?: string | null;
  actorName: string;
  action?: "update" | "rollback";
};

/**
 * Snapshots a record's state so it can be restored later. Call this BEFORE
 * applying a write — the snapshot is the state the record is ABOUT to be
 * changed away from, so history reads as "what it was before each save."
 * Never let a logging hiccup here fail the caller's real write.
 */
export async function recordRevision(input: RecordRevisionInput): Promise<void> {
  try {
    await prisma.contentRevision.create({
      data: {
        entityType: input.entityType,
        entityId: input.entityId,
        data: input.data as Prisma.InputJsonValue,
        actorId: input.actorId ?? null,
        actorName: input.actorName,
        action: input.action ?? "update",
      },
    });
  } catch (err) {
    console.error("recordRevision failed:", err);
  }
}

/**
 * Per-entity snapshot builders — each takes the record as the admin repository's
 * own findById()/include shape returns it, and maps it to exactly the shape
 * that entity's own update-schema input expects. A restore runs the stored
 * snapshot straight back through <Entity>Repository.update(), the same
 * validated path every normal edit already takes — never a direct write
 * that bypasses it.
 */

type MaterialRecord = {
  num: number;
  slug: string;
  name: string;
  tagline: string;
  description: string | null;
  material: string | null;
  finishes: string | null;
  formats: string;
  leadTime: string;
  heroImage: string | null;
  published: boolean;
  specs: { key: string; value: string; order: number }[];
  applications: { label: string; order: number }[];
  images: { url: string; alt: string | null; order: number }[];
};

export function materialSnapshot(record: MaterialRecord) {
  return {
    num: record.num,
    slug: record.slug,
    name: record.name,
    tagline: record.tagline,
    description: record.description ?? undefined,
    material: record.material ?? undefined,
    finishes: record.finishes ?? undefined,
    formats: record.formats,
    leadTime: record.leadTime,
    heroImage: record.heroImage ?? undefined,
    published: record.published,
    specs: record.specs.map(({ key, value, order }) => ({ key, value, order })),
    applications: record.applications.map(({ label, order }) => ({ label, order })),
    images: record.images.map(({ url, alt, order }) => ({ url, alt: alt ?? undefined, order })),
  };
}

type ProductRecord = {
  sku: string;
  slug: string;
  name: string;
  materialId: string;
  categoryId: string | null;
  shortDescription: string | null;
  description: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  featured: boolean;
  order: number;
  specifications: { key: string; value: string; order: number }[];
  variants: { sku: string; name: string; size: string | null; finish: string | null; color: string | null; price: unknown; currency: string; inStock: boolean; isDefault: boolean; order: number }[];
  images: { url: string; alt: string | null; variantId: string | null; isPrimary: boolean; order: number }[];
};

export function productSnapshot(record: ProductRecord) {
  return {
    sku: record.sku,
    slug: record.slug,
    name: record.name,
    materialId: record.materialId,
    categoryId: record.categoryId,
    shortDescription: record.shortDescription ?? undefined,
    description: record.description ?? undefined,
    status: record.status,
    featured: record.featured,
    order: record.order,
    specifications: record.specifications.map(({ key, value, order }) => ({ key, value, order })),
    variants: record.variants.map((v) => ({
      sku: v.sku,
      name: v.name,
      size: v.size ?? undefined,
      finish: v.finish ?? undefined,
      color: v.color ?? undefined,
      price: v.price != null ? Number(v.price) : undefined,
      currency: v.currency,
      inStock: v.inStock,
      isDefault: v.isDefault,
      order: v.order,
    })),
    // Note: variantId references are a pre-existing fragility (variants are
    // deleted/recreated on every update, so a stale id here can stop
    // matching after other edits happen in between) — left as-is, not
    // something this revision feature introduces or fixes.
    images: record.images.map(({ url, alt, variantId, isPrimary, order }) => ({ url, alt: alt ?? undefined, variantId: variantId ?? undefined, isPrimary, order })),
  };
}

type ProjectRecord = {
  slug: string;
  name: string;
  location: string;
  type: "RESIDENTIAL" | "COMMERCIAL" | "HOSPITALITY" | "LANDSCAPE";
  architect: string;
  year: number;
  description: string;
  technicalInfo: string | null;
  heroImage: string | null;
  featured: boolean;
  published: boolean;
  images: { url: string; alt: string | null; isHero: boolean; order: number }[];
  materials: { materialId: string }[];
};

export function projectSnapshot(record: ProjectRecord) {
  return {
    slug: record.slug,
    name: record.name,
    location: record.location,
    type: record.type,
    architect: record.architect,
    year: record.year,
    description: record.description,
    technicalInfo: record.technicalInfo ?? undefined,
    heroImage: record.heroImage ?? undefined,
    featured: record.featured,
    published: record.published,
    images: record.images.map(({ url, alt, isHero, order }) => ({ url, alt: alt ?? undefined, isHero, order })),
    materialIds: record.materials.map((m) => m.materialId),
  };
}

type BlogPostRecord = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  featured: boolean;
  published: boolean;
  publishedAt: Date | null;
  metaTitle: string | null;
  metaDescription: string | null;
  categoryId: string;
  authorId: string | null;
  tags: { tagId: string }[];
};

export function blogPostSnapshot(record: BlogPostRecord) {
  return {
    slug: record.slug,
    title: record.title,
    excerpt: record.excerpt,
    content: record.content,
    coverImage: record.coverImage ?? undefined,
    featured: record.featured,
    published: record.published,
    publishedAt: record.publishedAt ?? undefined,
    metaTitle: record.metaTitle ?? undefined,
    metaDescription: record.metaDescription ?? undefined,
    categoryId: record.categoryId,
    authorId: record.authorId ?? undefined,
    tagIds: record.tags.map((t) => t.tagId),
  };
}

/** Display label for an entity, used by the revision-history admin list/detail pages. */
export function labelForEntity(entityType: RevisionEntityType, data: Record<string, unknown>): string {
  switch (entityType) {
    case "Material":
    case "Product":
      return (data.name as string) ?? (data.slug as string) ?? "—";
    case "Project":
      return (data.name as string) ?? (data.slug as string) ?? "—";
    case "BlogPost":
      return (data.title as string) ?? (data.slug as string) ?? "—";
  }
}
