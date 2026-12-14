import { redirect } from "next/navigation";

/**
 * Alias for /admin, which already IS the dashboard (middleware protects
 * everything under /admin/* already, so this just forwards into that same
 * protected page rather than duplicating it).
 */
export default function AdminDashboardAlias() {
  redirect("/admin");
}
