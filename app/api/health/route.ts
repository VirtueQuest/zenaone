import { json } from "@/lib/cors";

export async function GET() {
  return json({
    ok: true,
    service: "zenaone-backend",
    time: new Date().toISOString(),
    version: "1.0.0",
  });
}
