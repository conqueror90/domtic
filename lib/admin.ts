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

import { NextResponse } from "next/server";

export async function requireAdminApi() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return {
      session: null,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const adminId = process.env.ADMIN_USER_ID;

  if (!adminId || session.user.id !== adminId) {
    return {
      session: null,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return {
    session,
    response: null,
  };
}
