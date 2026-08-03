import { NextRequest } from "next/server";
import { getTherapists, upsertTherapist } from "@/lib/store";
import { isAdmin, unauthorized } from "@/lib/auth";
import { json, optionsResponse } from "@/lib/cors";
import type { Therapist } from "@/types";

export async function OPTIONS(request: NextRequest) {
  return optionsResponse(request.headers.get("origin"));
}

/** GET /api/therapists?category=massage&all=1 */
export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;
  const all = searchParams.get("all") === "1";
  const list = getTherapists({ category, activeOnly: !all });
  return json({ data: list, total: list.length }, 200, origin);
}

/** POST /api/therapists — admin create */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!isAdmin(request)) return unauthorized();
  try {
    const body = (await request.json()) as Partial<Therapist>;
    if (!body.name) return json({ error: "name is required" }, 400, origin);
    const therapist: Therapist = {
      id: body.id || `t${Date.now()}`,
      name: body.name,
      image: body.image || "/placeholder-user.jpg",
      category: body.category || "massage",
      rating: Number(body.rating ?? 5),
      reviews: Number(body.reviews ?? 0),
      role: body.role || { en: "", zh: "", vi: "" },
      location: body.location || { en: "", zh: "", vi: "" },
      active: body.active !== false,
      phone: body.phone,
      bio: body.bio,
    };
    return json({ data: upsertTherapist(therapist) }, 201, origin);
  } catch (e) {
    return json({ error: String(e) }, 500, origin);
  }
}
