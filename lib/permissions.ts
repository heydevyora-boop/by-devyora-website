import type { Role } from "@prisma/client";
import { auth } from "@/lib/auth";

/**
 * Every permission the app knows about, grouped by domain.
 * Keep this as the single source of truth — actions/repositories/UI all read from it.
 */
export const PERMISSIONS = {
  MATERIAL_CREATE: "material:create",
  MATERIAL_UPDATE: "material:update",
  MATERIAL_DELETE: "material:delete",

  CATEGORY_MANAGE: "category:manage",

  BRANCH_MANAGE: "branch:manage",

  PRODUCT_CREATE: "product:create",
  PRODUCT_UPDATE: "product:update",
  PRODUCT_DELETE: "product:delete",
  PRODUCT_PUBLISH: "product:publish",

  VARIANT_MANAGE: "variant:manage",

  PROJECT_CREATE: "project:create",
  PROJECT_UPDATE: "project:update",
  PROJECT_DELETE: "project:delete",

  BLOG_CREATE: "blog:create",
  BLOG_UPDATE: "blog:update",
  BLOG_PUBLISH: "blog:publish",
  BLOG_DELETE: "blog:delete",

  DOWNLOAD_MANAGE: "download:manage",

  MEDIA_MANAGE: "media:manage",

  ENQUIRY_VIEW: "enquiry:view",
  ENQUIRY_MANAGE: "enquiry:manage",

  USER_MANAGE: "user:manage",

  GLOBAL_SETTINGS_MANAGE: "global-settings:manage",

  NAVIGATION_MANAGE: "navigation:manage",

  MANUFACTURING_MANAGE: "manufacturing:manage",
  ABOUT_MANAGE: "about:manage",

  REVIEW_MANAGE: "review:manage",

  ACTIVITY_LOG_VIEW: "activity-log:view",

  REVISION_VIEW: "revision:view",
  REVISION_ROLLBACK: "revision:rollback",

  REDIRECT_MANAGE: "redirect:manage",

  PAGE_MANAGE: "page:manage",

  LOCATION_CONTENT_MANAGE: "location-content:manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

/**
 * Role → permission set. ADMIN and EDITOR are byte-for-byte unchanged from
 * before the 6-tier RBAC expansion — every existing account keeps exactly
 * the access it already had. The 4 new roles below are additive.
 */
const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  EDITOR: [
    PERMISSIONS.PRODUCT_CREATE,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.VARIANT_MANAGE,
    PERMISSIONS.BLOG_CREATE,
    PERMISSIONS.BLOG_UPDATE,
    PERMISSIONS.MEDIA_MANAGE,
    PERMISSIONS.ENQUIRY_VIEW,
    PERMISSIONS.MANUFACTURING_MANAGE,
    PERMISSIONS.ABOUT_MANAGE,
    PERMISSIONS.REVIEW_MANAGE,
  ],
  ADMIN: Object.values(PERMISSIONS),

  // Owner-level — same full access as ADMIN. Kept as a distinct role (rather
  // than merging into ADMIN) so the org can reserve it for the one true
  // owner account while handing ADMIN out more freely.
  SUPER_ADMIN: Object.values(PERMISSIONS),

  CONTENT_MANAGER: [
    PERMISSIONS.MEDIA_MANAGE,
    PERMISSIONS.BLOG_CREATE,
    PERMISSIONS.BLOG_UPDATE,
    PERMISSIONS.BLOG_PUBLISH,
    PERMISSIONS.BLOG_DELETE,
    PERMISSIONS.ABOUT_MANAGE,
    PERMISSIONS.MANUFACTURING_MANAGE,
    PERMISSIONS.NAVIGATION_MANAGE,
    PERMISSIONS.PAGE_MANAGE,
    PERMISSIONS.DOWNLOAD_MANAGE,
    PERMISSIONS.REVISION_VIEW,
    PERMISSIONS.REVISION_ROLLBACK,
  ],

  PRODUCT_MANAGER: [
    PERMISSIONS.MATERIAL_CREATE,
    PERMISSIONS.MATERIAL_UPDATE,
    PERMISSIONS.MATERIAL_DELETE,
    PERMISSIONS.CATEGORY_MANAGE,
    PERMISSIONS.PRODUCT_CREATE,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.PRODUCT_DELETE,
    PERMISSIONS.PRODUCT_PUBLISH,
    PERMISSIONS.VARIANT_MANAGE,
    PERMISSIONS.PROJECT_CREATE,
    PERMISSIONS.PROJECT_UPDATE,
    PERMISSIONS.PROJECT_DELETE,
    PERMISSIONS.MEDIA_MANAGE,
    PERMISSIONS.LOCATION_CONTENT_MANAGE,
    PERMISSIONS.REVISION_VIEW,
    PERMISSIONS.REVISION_ROLLBACK,
  ],

  MARKETING_MANAGER: [
    PERMISSIONS.REVIEW_MANAGE,
    PERMISSIONS.NAVIGATION_MANAGE,
    PERMISSIONS.PAGE_MANAGE,
    PERMISSIONS.LOCATION_CONTENT_MANAGE,
    PERMISSIONS.REDIRECT_MANAGE,
    PERMISSIONS.MEDIA_MANAGE,
  ],

  // Read-only by design: an empty permission set naturally blocks every
  // mutating Server Action (hasPermission() returns false for anything),
  // while still being able to open any /admin/* page, since read access to
  // admin pages has never depended on role — only the mutations do.
  VIEWER: [],
};

export function hasPermission(role: Role | undefined, permission: Permission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends Error {
  constructor(message = "You don't have permission to do that.") {
    super(message);
    this.name = "ForbiddenError";
  }
}

/**
 * Server-side guard for use inside Server Actions / Route Handlers.
 * Throws UnauthorizedError if not signed in, ForbiddenError if signed in
 * but missing the required permission. Returns the session on success.
 */
export async function requirePermission(permission: Permission) {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError();
  if (!hasPermission(session.user.role, permission)) throw new ForbiddenError();
  return session;
}

/** Lighter-weight guard: just requires an authenticated session, any role. */
export async function requireSession() {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError();
  return session;
}

/** Requires the ADMIN role specifically. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError();
  if (session.user.role !== "ADMIN") throw new ForbiddenError();
  return session;
}
