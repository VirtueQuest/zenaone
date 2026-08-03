import { NextRequest } from "next/server";
import { getAdminPassword } from "@/lib/auth";
import { json, optionsResponse } from "@/lib/cors";

export async function OPTIONS(request: NextRequest) {
  return optionsResponse(request.headers.get("origin"));
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  try {
    const body = (await request.json()) as { password?: string };
    if ((body.password || "") !== getAdminPassword()) {
      return json({ error: "Incorrect password" }, 401, origin);
    }
    return json({
      ok: true,
      token: body.password,
      message: "Use Authorization: Bearer <token> for admin APIs",
    }, 200, origin);
  } catch {
    return json({ error: "Invalid body" }, 400, origin);
  }
}
