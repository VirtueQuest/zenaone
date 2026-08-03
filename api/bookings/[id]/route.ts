import { NextRequest } from "next/server";
import { getBookingById, updateBookingStatus } from "@/lib/store";
import { isAdmin, unauthorized } from "@/lib/auth";
import { json, optionsResponse } from "@/lib/cors";
import type { Booking } from "@/types";

type Ctx = { params: Promise<{ id: string }> };

export async function OPTIONS(request: NextRequest) {
  return optionsResponse(request.headers.get("origin"));
}

export async function GET(request: NextRequest, context: Ctx) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  const { id } = await context.params;
  const booking = getBookingById(id);
  if (!booking) return json({ error: "Not found" }, 404, origin);
  return json({ data: booking }, 200, origin);
}

export async function PATCH(request: NextRequest, context: Ctx) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  const { id } = await context.params;
  try {
    const body = (await request.json()) as { status?: Booking["status"] };
    const allowed = ["pending", "confirmed", "completed", "cancelled"];
    if (!body.status || !allowed.includes(body.status)) {
      return json({ error: "status must be pending|confirmed|completed|cancelled" }, 400, origin);
    }
    const updated = updateBookingStatus(id, body.status);
    if (!updated) return json({ error: "Not found" }, 404, origin);
    return json({ data: updated }, 200, origin);
  } catch (e) {
    return json({ error: String(e) }, 500, origin);
  }
}
