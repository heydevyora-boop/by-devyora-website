import { redirect } from "next/navigation";

/**
 * Alias for /login (the real sign-in page, outside the protected /admin/*
 * tree so middleware never blocks it). Unauthenticated visitors who land
 * here are bounced by middleware to /login anyway before this ever
 * renders; this only matters for an already-authenticated visitor who
 * types this exact URL, sending them straight to the dashboard.
 */
export default function AdminLoginAlias() {
  redirect("/admin");
}
