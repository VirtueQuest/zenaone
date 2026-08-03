import { NextRequest } from "next/server";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "zena2026";
}

/** Bearer token or x-admin-password header */
export function isAdmin(request: NextRequest): boolean {
  const expected = getAdminPassword();
  const auth = request.headers.get("authorization") || "";
  if (auth.startsWith("Bearer ")) {
    const token = auth.slice(7).trim();
    if (token && token === expected) return true;
  }
  const headerPw = request.headers.get("x-admin-password") || "";
  return headerPw === expected;
}

export function unauthorized() {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
