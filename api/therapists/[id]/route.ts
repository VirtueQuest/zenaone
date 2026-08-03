import { NextRequest } from "next/server";
import { getTherapistById, upsertTherapist, deleteTherapist } from "@/lib/store";
import { isAdmin, unauthorized } from "@/lib/auth";
import { json, optionsResponse } from "@/lib/cors";
import type { Therapist } from "@/types";

type Ctx = { params: Promise<{ id: string }> };

export async function OPTIONS(request: NextRequest) {
  return optionsResponse(request.headers.get("origin"));
}

export async function GET(request: NextRequest, context: Ctx) {
  const origin = request.headers.get("origin");
  const { id } = await context.params;
  const therapist = getTherapistById(id);
  if (!therapist) return json({ error: "Not found" }, 404, origin);
  return json({ data: therapist }, 200, origin);
}

export async function PUT(request: NextRequest, context: Ctx) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  const { id } = await context.params;
  const existing = getTherapistById(id);
  if (!existing) return json({ error: "Not found" }, 404, origin);
  try {
    const body = (await request.json()) as Partial<Therapist>;
    const updated: Therapist = { ...existing, ...body, id };
    return json({ data: upsertTherapist(updated) }, 200, origin);
  } catch (e) {
    return json({ error: String(e) }, 500, origin);
  }
}

export async function DELETE(request: NextRequest, context: Ctx) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  const { id } = await context.params;
  if (!deleteTherapist(id)) return json({ error: "Not found" }, 404, origin);
  return json({ ok: true }, 200, origin);
}
