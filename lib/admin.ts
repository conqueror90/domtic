import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function requireAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const adminId = process.env.ADMIN_USER_ID;

  if (!adminId || session.user.id !== adminId) {
    redirect("/");
  }

  return session;
}
