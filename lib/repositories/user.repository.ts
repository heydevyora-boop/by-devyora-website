import bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CreateUserInput, UpdateUserInput } from "@/lib/validations/user";

const SAFE_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
  disabled: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

export class UserRepository {
  static async listForPicker() {
    return prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true },
      orderBy: { name: "asc" },
    });
  }

  /** Admin-only account list — never selects passwordHash. */
  static async findAll() {
    return prisma.user.findMany({ select: SAFE_SELECT, orderBy: { createdAt: "asc" } });
  }

  static async findById(id: string) {
    return prisma.user.findUnique({ where: { id }, select: SAFE_SELECT });
  }

  static async create(data: CreateUserInput) {
    const passwordHash = await bcrypt.hash(data.password, 12);
    return prisma.user.create({
      data: { name: data.name, email: data.email, role: data.role, passwordHash },
      select: SAFE_SELECT,
    });
  }

  static async update(data: UpdateUserInput) {
    const { id, password, ...rest } = data;
    const updateData: Prisma.UserUpdateInput = { ...rest };
    if (password) {
      updateData.passwordHash = await bcrypt.hash(password, 12);
    }
    return prisma.user.update({ where: { id }, data: updateData, select: SAFE_SELECT });
  }

  static async delete(id: string) {
    return prisma.user.delete({ where: { id }, select: SAFE_SELECT });
  }
}
