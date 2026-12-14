import { Prisma } from "@prisma/client";

/**
 * Turns a Prisma unique-constraint violation (P2002) into a specific,
 * actionable message naming the field that collided (e.g. "slug", "sku") —
 * instead of every create/update action falling back to the same generic
 * "Could not save" message regardless of cause. Any other error returns
 * `fallback` unchanged, so existing error handling for everything else is
 * untouched.
 */
export function friendlyUniqueConstraintError(err: unknown, fallback: string): string {
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
    const field = extractUniqueConstraintFields(err.meta) ?? "value";
    return `This ${field} is already in use by another record — please choose a different one.`;
  }
  return fallback;
}

/**
 * Where the colliding field name lives in `err.meta` differs by Prisma
 * driver: the classic query engine reports `target` directly, while the
 * `@prisma/adapter-pg` driver adapter this project uses nests it under
 * `driverAdapterError.cause.constraint.fields` instead.
 */
function extractUniqueConstraintFields(meta: unknown): string | null {
  if (!meta || typeof meta !== "object") return null;
  const m = meta as Record<string, unknown>;

  if (Array.isArray(m.target)) return m.target.join(", ");
  if (typeof m.target === "string") return m.target;

  const driverFields = (m.driverAdapterError as { cause?: { constraint?: { fields?: unknown } } } | undefined)?.cause?.constraint
    ?.fields;
  if (Array.isArray(driverFields)) return driverFields.join(", ");

  return null;
}
