import { NextRequest } from "next/server";
import { getContent, saveContent, resetContent } from "@/lib/store";
import { isAdmin, unauthorized } from "@/lib/auth";
import { json, optionsResponse } from "@/lib/cors";
import type { SiteContent } from "@/types";

export async function OPTIONS(request: NextRequest) {
  return optionsResponse(request.headers.get("origin"));
}

export async function GET(request: NextRequest) {
  return json(getContent(), 200, request.headers.get("origin"));
}

export async function PUT(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  try {
    const body = (await request.json()) as SiteContent;
    if (!body.hero || !Array.isArray(body.technicians)) {
      return json({ error: "Invalid content: need hero and technicians" }, 400, origin);
    }
    return json(saveContent(body), 200, origin);
  } catch (e) {
    return json({ error: String(e) }, 500, origin);
  }
}

export async function DELETE(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  return json(resetContent(), 200, origin);
}
