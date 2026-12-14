"use server";

import { AuthError } from "next-auth";
import { signIn, auth } from "@/lib/auth";
import { loginSchema } from "@/lib/validations/auth";
import { isLoginRateLimited, recordLoginAttempt, clearLoginAttempts } from "@/lib/admin/rate-limit";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

/**
 * Server action bound to the login form. Uses Auth.js's signIn() with
 * redirect: false so we can return field-level errors instead of throwing
 * across the network boundary.
 */
export async function loginAction(
  _prevState: ActionState | null,
  formData: FormData
): Promise<ActionState<{ redirectTo: string }>> {
  const raw = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  // Keyed by the attempted email, not the caller's IP — this is a Server
  // Action (no request object to read an IP from here) and the goal is
  // slowing down repeated guesses against one account either way.
  const rateLimitKey = parsed.data.email.toLowerCase();
  if (isLoginRateLimited(rateLimitKey)) {
    return { ok: false, error: "Too many attempts. Please wait a few minutes and try again." };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
    clearLoginAttempts(rateLimitKey);
    const session = await auth();
    if (session?.user) {
      await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? parsed.data.email, action: "auth.login", entityType: "User", entityId: session.user.id, summary: `${session.user.name ?? parsed.data.email} signed in` });
    }
    return { ok: true, data: { redirectTo: "/admin" } };
  } catch (err) {
    if (err instanceof AuthError) {
      recordLoginAttempt(rateLimitKey);
      switch (err.type) {
        case "CredentialsSignin":
          return { ok: false, error: "Incorrect email or password." };
        default:
          return { ok: false, error: "Sign-in failed. Please try again." };
      }
    }
    // NEXT_REDIRECT is thrown internally by signIn() in some configurations —
    // rethrow anything that isn't a recognized AuthError so Next.js can handle it.
    throw err;
  }
}

export async function logoutAction() {
  const session = await auth();
  if (session?.user) {
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "auth.logout", entityType: "User", entityId: session.user.id, summary: `${session.user.name ?? session.user.email} signed out` });
  }
  const { signOut } = await import("@/lib/auth");
  await signOut({ redirectTo: "/login" });
}
