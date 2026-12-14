import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { CreateReviewInput, UpdateReviewInput } from "@/lib/validations/review";
import { reviewImportRowSchema, type ReviewImportRowInput } from "@/lib/validations/review";
import { rawRowToImportInput, type RawReviewCsvRow } from "@/lib/reviews/csv";

export class ReviewRepository {
  static async findAll() {
    return prisma.review.findMany({
      include: { materials: { select: { id: true, name: true, slug: true } } },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
  }

  static async findById(id: string) {
    return prisma.review.findUnique({ where: { id }, include: { materials: true } });
  }

  static async create(data: CreateReviewInput) {
    const { materialIds, reviewDate, ...rest } = data;
    return prisma.review.create({
      data: {
        ...rest,
        reviewDate: new Date(reviewDate),
        materials: { connect: materialIds.map((id) => ({ id })) },
      },
    });
  }

  static async update(data: UpdateReviewInput) {
    const { id, materialIds, reviewDate, ...rest } = data;
    return prisma.review.update({
      where: { id },
      data: {
        ...rest,
        reviewDate: new Date(reviewDate),
        materials: { set: materialIds.map((mid) => ({ id: mid })) },
      },
    });
  }

  static async delete(id: string) {
    return prisma.review.delete({ where: { id } });
  }

  // One published review for a given material's page — used as the
  // "testimonial strip" on product/sub-product hero sections. `null` means
  // the page should fall back to its existing generic placeholder copy.
  static findForMaterial = cache(async (materialSlug: string) => {
    return prisma.review.findFirst({
      where: { status: "PUBLISHED", materials: { some: { slug: materialSlug } } },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
  });

  static findForHomepage = cache(async () => {
    return prisma.review.findMany({
      where: { status: "PUBLISHED", showOnHomepage: true },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      take: 6,
    });
  });

  // --- Bulk CSV import -------------------------------------------------
  // Validates every row and flags duplicates against what's already in the
  // DB, but writes nothing — the admin UI shows this as a preview first.
  static async previewImport(rawRows: RawReviewCsvRow[]) {
    const existing = await prisma.review.findMany({ select: { customerName: true, text: true } });
    const existingKeys = new Set(existing.map((r) => dedupeKey(r.customerName, r.text)));
    const materials = await prisma.material.findMany({ select: { id: true, slug: true } });
    const materialBySlug = new Map(materials.map((m) => [m.slug, m.id]));

    const seenInBatch = new Set<string>();
    type PreviewRow = {
      rowNumber: number;
      status: "valid" | "duplicate" | "invalid";
      errors: string[];
      unmatchedSlugs: string[];
      data?: ReviewImportRowInput & { materialIds: string[] };
      raw: RawReviewCsvRow;
    };
    const rows: PreviewRow[] = [];

    rawRows.forEach((raw, i) => {
      const rowNumber = i + 2; // 1-indexed + header row
      const input = rawRowToImportInput(raw);
      const parsed = reviewImportRowSchema.safeParse(input);
      if (!parsed.success) {
        rows.push({
          rowNumber,
          status: "invalid",
          errors: parsed.error.issues.map((iss) => `${String(iss.path[0])}: ${iss.message}`),
          unmatchedSlugs: [],
          raw,
        });
        return;
      }

      const key = dedupeKey(parsed.data.customerName, parsed.data.text);
      if (existingKeys.has(key) || seenInBatch.has(key)) {
        rows.push({ rowNumber, status: "duplicate", errors: [], unmatchedSlugs: [], raw });
        return;
      }
      seenInBatch.add(key);

      const materialIds: string[] = [];
      const unmatchedSlugs: string[] = [];
      for (const slug of parsed.data.materialSlugs) {
        const id = materialBySlug.get(slug);
        if (id) materialIds.push(id);
        else unmatchedSlugs.push(slug);
      }

      rows.push({ rowNumber, status: "valid", errors: [], unmatchedSlugs, data: { ...parsed.data, materialIds }, raw });
    });

    return {
      rows,
      summary: {
        total: rows.length,
        valid: rows.filter((r) => r.status === "valid").length,
        duplicate: rows.filter((r) => r.status === "duplicate").length,
        invalid: rows.filter((r) => r.status === "invalid").length,
      },
    };
  }

  // Inserts only the rows the preview marked valid — called after the admin
  // reviews the preview and confirms.
  static async confirmImport(validRows: (ReviewImportRowInput & { materialIds: string[] })[]) {
    let created = 0;
    for (const row of validRows) {
      await prisma.review.create({
        data: {
          customerName: row.customerName,
          text: row.text,
          rating: row.rating,
          reviewDate: row.reviewDate,
          source: row.source,
          showOnHomepage: row.showOnHomepage,
          materials: { connect: row.materialIds.map((id) => ({ id })) },
        },
      });
      created++;
    }
    return created;
  }
}

function dedupeKey(customerName: string, text: string): string {
  return `${customerName.trim().toLowerCase()}|${text.trim().toLowerCase()}`;
}
