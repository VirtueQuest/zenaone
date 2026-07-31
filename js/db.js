/**
 * Zena DB client — production: EdgeOne /api/content (KV)
 * fallback: localStorage + embedded defaults
 */
const DB_KEY = "zena_db_v1";
const API_URL = "/api/content";

const DEFAULT_HERO = {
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
};

const DEFAULT_TECHNICIANS = [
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
];

function defaultDb() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    hero: JSON.parse(JSON.stringify(DEFAULT_HERO)),
    technicians: JSON.parse(JSON.stringify(DEFAULT_TECHNICIANS)),
    source: "defaults",
  };
}

function readLocal() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data.hero || !Array.isArray(data.technicians)) return null;
    data.source = data.source || "local";
    return data;
  } catch {
    return null;
  }
}

function writeLocal(db) {
  const payload = {
    version: db.version || 1,
    updatedAt: new Date().toISOString(),
    hero: db.hero,
    technicians: db.technicians,
  };
  localStorage.setItem(DB_KEY, JSON.stringify(payload));
  return { ...payload, source: "local" };
}

/** Load content: API (KV) → localStorage → defaults */
async function loadDb() {
  try {
    const res = await fetch(API_URL, { headers: { Accept: "application/json" } });
    if (res.ok) {
      const data = await res.json();
      if (data && data.hero && Array.isArray(data.technicians)) {
        // Mirror to local for offline resilience
        try {
          localStorage.setItem(
            DB_KEY,
            JSON.stringify({
              version: data.version || 1,
              updatedAt: data.updatedAt,
              hero: data.hero,
              technicians: data.technicians,
            })
          );
        } catch (_) {}
        return { ...data, source: data.source || "kv" };
      }
    }
  } catch (_) {
    /* offline or static host without functions */
  }
  const local = readLocal();
  if (local) return local;
  return defaultDb();
}

/**
 * Save content. password required for production KV write.
 * Always writes localStorage; tries API when password provided.
 */
async function saveDb(db, password) {
  const local = writeLocal(db);
  if (!password) return local;

  try {
    const res = await fetch(API_URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + password,
      },
      body: JSON.stringify({
        version: db.version || 1,
        hero: db.hero,
        technicians: db.technicians,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ...local, source: "local", apiError: data.error || res.statusText };
    }
    return { ...data, source: "kv" };
  } catch (e) {
    return { ...local, source: "local", apiError: String(e.message || e) };
  }
}

async function resetDb(password) {
  const defaults = defaultDb();
  writeLocal(defaults);
  if (!password) return defaults;
  try {
    const res = await fetch(API_URL, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + password },
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ...data, source: "kv" };
    return { ...defaults, apiError: data.error || res.statusText };
  } catch (e) {
    return { ...defaults, apiError: String(e.message || e) };
  }
}

function exportDb(db) {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "zena-database.json";
  a.click();
  URL.revokeObjectURL(url);
}

function importDbFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data.hero || !Array.isArray(data.technicians)) throw new Error("Invalid schema");
        resolve(data);
      } catch (e) {
        reject(e);
      }
    };
    reader.onerror = () => reject(new Error("Read failed"));
    reader.readAsText(file);
  });
}

window.ZenaDB = {
  DB_KEY,
  API_URL,
  DEFAULT_HERO,
  DEFAULT_TECHNICIANS,
  defaultDb,
  loadDb,
  saveDb,
  resetDb,
  exportDb,
  importDbFile,
  readLocal,
};
