/**
 * Zena content API — EdgeOne Pages Function + KV
 * Bind KV namespace with variable name: ZENA_KV
 * Env: ADMIN_PASSWORD (default zena2026)
 *
 * GET    /api/content  public
 * PUT    /api/content  admin Bearer token
 * DELETE /api/content  reset defaults (admin)
 */

const CONTENT_KEY = "zena_site_content";

const DEFAULT_CONTENT = {
  version: 1,
  updatedAt: null,
  hero: {
    badge: {
      en: "Massage & Spa booking, 24/7",
      zh: "全天候按摩与水疗预约",
      vi: "Đặt lịch Massage & Spa, 24/7",
    },
    title: {
      en: "Book professional massage & spa, right at home",
      zh: "在家即可预约专业按摩与水疗",
      vi: "Đặt lịch massage & spa chuyên nghiệp, ngay tại nhà",
    },
    description: {
      en: "Zena connects you with verified therapists for relaxing massage, beauty and spa treatments — anytime, anywhere, with transparent pricing.",
      zh: "Zena 为您连接经过认证的技师，提供放松按摩、美容与水疗服务 —— 随时随地，价格透明。",
      vi: "Zena kết nối bạn với kỹ thuật viên đã xác minh cho các liệu trình massage, làm đẹp và spa — mọi lúc, mọi nơi, giá minh bạch.",
    },
    rating: "4.9",
    bookings: "500K+",
  },
  technicians: [
    { id: "t1", name: "Ngoc Anh", image: "assets/tech-1.png", category: "massage", rating: 4.9, reviews: 328,
      role: { en: "Body Massage Specialist", zh: "全身按摩专家", vi: "Chuyên viên Massage Body" },
      location: { en: "District 1, HCMC", zh: "胡志明市第一郡", vi: "Quận 1, TP.HCM" } },
    { id: "t2", name: "Thu Ha", image: "assets/tech-2.png", category: "spa", rating: 4.8, reviews: 254,
      role: { en: "Spa Therapist", zh: "水疗理疗师", vi: "Chuyên viên Spa" },
      location: { en: "Cau Giay, Hanoi", zh: "河内纸桥郡", vi: "Cầu Giấy, Hà Nội" } },
    { id: "t3", name: "Mai Linh", image: "assets/tech-3.png", category: "beauty", rating: 5.0, reviews: 412,
      role: { en: "Beauty & Skincare Expert", zh: "美容护肤专家", vi: "Chuyên gia Làm đẹp & Da" },
      location: { en: "Hai Chau, Da Nang", zh: "岘港海洲郡", vi: "Hải Châu, Đà Nẵng" } },
    { id: "t4", name: "Phuong Vy", image: "assets/tech-4.png", category: "therapy", rating: 4.9, reviews: 197,
      role: { en: "Therapeutic Massage", zh: "理疗按摩师", vi: "Trị liệu Massage" },
      location: { en: "District 3, HCMC", zh: "胡志明市第三郡", vi: "Quận 3, TP.HCM" } },
    { id: "t5", name: "Kim Chi", image: "assets/tech-5.png", category: "massage", rating: 4.7, reviews: 183,
      role: { en: "Foot Massage Specialist", zh: "足部按摩专家", vi: "Chuyên viên Massage Chân" },
      location: { en: "Ba Dinh, Hanoi", zh: "河内巴亭郡", vi: "Ba Đình, Hà Nội" } },
    { id: "t6", name: "Bao Tran", image: "assets/tech-6.png", category: "spa", rating: 4.9, reviews: 276,
      role: { en: "Senior Spa Specialist", zh: "高级水疗专家", vi: "Chuyên viên Spa cao cấp" },
      location: { en: "Son Tra, Da Nang", zh: "岘港山茶郡", vi: "Sơn Trà, Đà Nẵng" } },
  ],
};

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 && data && !data.error ? "public, max-age=30" : "no-store",
      ...corsHeaders(origin),
    },
  });
}

function getKv(env) {
  if (typeof ZENA_KV !== "undefined" && ZENA_KV) return ZENA_KV;
  if (env && env.ZENA_KV) return env.ZENA_KV;
  if (env && env.my_kv) return env.my_kv;
  return null;
}

function getAdminPassword(env) {
  return (env && env.ADMIN_PASSWORD) || "zena2026";
}

function isAuthorized(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  return Boolean(token && token === getAdminPassword(env));
}

function validateContent(body) {
  if (!body || typeof body !== "object") return "Invalid JSON body";
  if (!body.hero || typeof body.hero !== "object") return "Missing hero";
  if (!Array.isArray(body.technicians)) return "Missing technicians array";
  for (const t of body.technicians) {
    if (!t.id || !t.name) return "Each technician needs id and name";
  }
  return null;
}

export async function onRequest(context) {
  const { request, env } = context;
  const origin = request.headers.get("Origin") || "*";

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }

  const kv = getKv(env);

  try {
    if (request.method === "GET") {
      if (!kv) {
        return json({ ...DEFAULT_CONTENT, updatedAt: new Date().toISOString(), source: "defaults" }, 200, origin);
      }
      const raw = await kv.get(CONTENT_KEY, { type: "json" });
      if (!raw) {
        return json({ ...DEFAULT_CONTENT, updatedAt: new Date().toISOString(), source: "defaults" }, 200, origin);
      }
      return json({ ...raw, source: "kv" }, 200, origin);
    }

    if (request.method === "PUT") {
      if (!isAuthorized(request, env)) return json({ error: "Unauthorized" }, 401, origin);
      if (!kv) return json({ error: "KV not bound. Bind namespace as ZENA_KV in EdgeOne console." }, 503, origin);
      const body = await request.json();
      const err = validateContent(body);
      if (err) return json({ error: err }, 400, origin);
      const payload = {
        version: body.version || 1,
        updatedAt: new Date().toISOString(),
        hero: body.hero,
        technicians: body.technicians,
      };
      await kv.put(CONTENT_KEY, JSON.stringify(payload));
      return json({ ok: true, ...payload, source: "kv" }, 200, origin);
    }

    if (request.method === "DELETE") {
      if (!isAuthorized(request, env)) return json({ error: "Unauthorized" }, 401, origin);
      if (!kv) return json({ error: "KV not bound" }, 503, origin);
      const defaults = { ...DEFAULT_CONTENT, updatedAt: new Date().toISOString() };
      await kv.put(CONTENT_KEY, JSON.stringify(defaults));
      return json({ ok: true, ...defaults, source: "kv" }, 200, origin);
    }

    return json({ error: "Method not allowed" }, 405, origin);
  } catch (e) {
    return json({ error: String(e && e.message ? e.message : e) }, 500, origin);
  }
}
