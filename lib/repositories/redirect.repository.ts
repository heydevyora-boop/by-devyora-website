import { prisma } from "@/lib/prisma";
import type { CreateRedirectInput, UpdateRedirectInput } from "@/lib/validations/redirect";

export class RedirectLoopError extends Error {
  constructor(message = "This would create a redirect loop.") {
    super(message);
    this.name = "RedirectLoopError";
  }
}

export class RedirectRepository {
  static async findAll() {
    return prisma.redirect.findMany({ orderBy: { createdAt: "desc" } });
  }

  static async findById(id: string) {
    return prisma.redirect.findUnique({ where: { id } });
  }

  static async create(data: CreateRedirectInput) {
    await assertNoLoop(data.source, data.destination);
    return prisma.redirect.create({
      data: {
        source: data.source,
        destination: data.destination,
        type: data.type,
        enabled: data.enabled,
        notes: data.notes || null,
      },
    });
  }

  static async update(data: UpdateRedirectInput) {
    const { id, ...rest } = data;
    const current = await prisma.redirect.findUniqueOrThrow({ where: { id } });
    const source = rest.source ?? current.source;
    const destination = rest.destination ?? current.destination;
    await assertNoLoop(source, destination, id);
    return prisma.redirect.update({ where: { id }, data: normalize(rest) });
  }

  static async delete(id: string) {
    return prisma.redirect.delete({ where: { id } });
  }
}

/**
 * Loop detection (Priority 4 requirement): rejects a redirect whose source
 * equals its own destination, and walks the destination chain (up to a
 * sane depth) to reject one that would eventually point back to its own
 * source through other enabled redirects.
 */
async function assertNoLoop(source: string, destination: string, selfId?: string) {
  if (normalizePath(source) === normalizePath(destination)) {
    throw new RedirectLoopError("A redirect can't point to itself.");
  }

  let current = destination;
  const visited = new Set<string>([normalizePath(source)]);
  for (let i = 0; i < 25; i++) {
    const normalizedCurrent = normalizePath(current);
    if (visited.has(normalizedCurrent)) {
      throw new RedirectLoopError("This would create a redirect loop through existing redirects.");
    }
    visited.add(normalizedCurrent);
    const next = await prisma.redirect.findFirst({
      where: { source: current, enabled: true, ...(selfId ? { NOT: { id: selfId } } : {}) },
    });
    if (!next) return;
    current = next.destination;
  }
  throw new RedirectLoopError("Redirect chain is too deep (25+ hops) — likely a loop.");
}

function normalizePath(value: string) {
  return value.trim().toLowerCase().replace(/\/+$/, "");
}

function normalize(data: Partial<CreateRedirectInput>) {
  return {
    ...(data.source !== undefined ? { source: data.source } : {}),
    ...(data.destination !== undefined ? { destination: data.destination } : {}),
    ...(data.type !== undefined ? { type: data.type } : {}),
    ...(data.enabled !== undefined ? { enabled: data.enabled } : {}),
    ...(data.notes !== undefined ? { notes: data.notes || null } : {}),
  };
}
