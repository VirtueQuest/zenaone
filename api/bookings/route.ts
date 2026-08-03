import { NextRequest } from "next/server";
import { createBooking, getBookings } from "@/lib/store";
import { isAdmin, unauthorized } from "@/lib/auth";
import { json, optionsResponse } from "@/lib/cors";
import type { CreateBookingInput } from "@/types";

export async function OPTIONS(request: NextRequest) {
  return optionsResponse(request.headers.get("origin"));
}

export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  const list = getBookings();
  return json({ data: list, total: list.length }, 200, origin);
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  try {
    const body = (await request.json()) as CreateBookingInput;
    const required = ["therapistId", "customerName", "customerPhone", "service", "scheduledAt", "address"] as const;
    for (const key of required) {
      if (!body[key] || String(body[key]).trim() === "") {
        return json({ error: `${key} is required` }, 400, origin);
      }
    }
    return json({ data: createBooking(body) }, 201, origin);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const status = msg.includes("not found") || msg.includes("inactive") ? 400 : 500;
    return json({ error: msg }, status, origin);
  }
}
