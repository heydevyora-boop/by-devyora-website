import { cache } from "react";
import type { NavMenu } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CreateNavigationItemInput, UpdateNavigationItemInput } from "@/lib/validations/navigation";

// The header links the site shipped with before this module existed — kept
// as a fallback so an empty HEADER menu (nothing added in the admin yet)
// renders exactly as before, not a blank nav bar. The footer had no link
// row before this module, so its default is deliberately empty.
const DEFAULT_ITEMS: Record<NavMenu, { label: string; href: string; order: number; newTab: boolean }[]> = {
  HEADER: [
    { label: "Projects", href: "/projects", order: 0, newTab: false },
    { label: "Journal", href: "/journal", order: 1, newTab: false },
    { label: "Manufacturing", href: "/manufacturing", order: 2, newTab: false },
    { label: "About", href: "/about", order: 3, newTab: false },
    { label: "Contact", href: "/contact", order: 4, newTab: false },
  ],
  FOOTER: [],
};

export class NavigationRepository {
  /** Memoized per request. Falls back to the pre-CMS defaults if the menu has no admin-added rows yet. */
  static findByMenu = cache(async (menu: NavMenu) => {
    const items = await prisma.navigationItem.findMany({ where: { menu }, orderBy: { order: "asc" } });
    if (items.length > 0) return items;
    return DEFAULT_ITEMS[menu].map((item, i) => ({
      id: `default-${menu}-${i}`,
      menu,
      ...item,
      createdAt: new Date(0),
    }));
  });

  static async findAll() {
    return prisma.navigationItem.findMany({ orderBy: [{ menu: "asc" }, { order: "asc" }] });
  }

  static async findById(id: string) {
    return prisma.navigationItem.findUnique({ where: { id } });
  }

  static async create(data: CreateNavigationItemInput) {
    return prisma.navigationItem.create({ data });
  }

  static async update(data: UpdateNavigationItemInput) {
    const { id, ...rest } = data;
    return prisma.navigationItem.update({ where: { id }, data: rest });
  }

  static async delete(id: string) {
    return prisma.navigationItem.delete({ where: { id } });
  }
}
