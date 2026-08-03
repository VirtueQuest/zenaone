import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import type { Booking, SiteContent, Therapist, CreateBookingInput } from "@/types";


const DATA_DIR = join(process.cwd(), "data");
const CONTENT_FILE = join(DATA_DIR, "content.json");
const BOOKINGS_FILE = join(DATA_DIR, "bookings.json");

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
}

function readJson<T>(file: string, fallback: T): T {
  try {
    if (!existsSync(file)) return fallback;
    return JSON.parse(readFileSync(file, "utf-8")) as T;
  } catch {
    return fallback;
  }
}

function writeJson(file: string, data: unknown) {
  ensureDataDir();
  writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

/* -------- Content / therapists -------- */

function loadSeed(): SiteContent {
  const seedPath = join(DATA_DIR, "seed.json");
  const fallback: SiteContent = {
    version: 1,
    updatedAt: new Date().toISOString(),
    hero: {
      badge: { en: "Massage & Spa booking, 24/7", zh: "全天候按摩与水疗预约", vi: "Đặt lịch Massage & Spa, 24/7" },
      title: { en: "Book professional massage & spa, right at home", zh: "在家即可预约专业按摩与水疗", vi: "Đặt lịch massage & spa chuyên nghiệp, ngay tại nhà" },
      description: { en: "Zena connects you with verified therapists.", zh: "Zena 为您连接经过认证的技师。", vi: "Zena kết nối bạn với kỹ thuật viên đã xác minh." },
      rating: "4.9",
      bookings: "500K+",
    },
    technicians: [],
  };
  return readJson<SiteContent>(seedPath, fallback);
}

export function getContent(): SiteContent {
  const fallback = { ...loadSeed(), updatedAt: new Date().toISOString() };
  return readJson<SiteContent>(CONTENT_FILE, fallback);
}

export function saveContent(content: SiteContent): SiteContent {
  const next: SiteContent = {
    ...content,
    version: content.version || 1,
    updatedAt: new Date().toISOString(),
  };
  writeJson(CONTENT_FILE, next);
  return next;
}

export function getTherapists(opts?: {
  category?: string;
  activeOnly?: boolean;
}): Therapist[] {
  let list = getContent().technicians || [];
  if (opts?.category && opts.category !== "all") {
    list = list.filter((t) => t.category === opts.category);
  }
  if (opts?.activeOnly !== false) {
    list = list.filter((t) => t.active !== false);
  }
  return list;
}

export function getTherapistById(id: string): Therapist | null {
  return getContent().technicians.find((t) => t.id === id) || null;
}

export function upsertTherapist(therapist: Therapist): Therapist {
  const content = getContent();
  const idx = content.technicians.findIndex((t) => t.id === therapist.id);
  if (idx >= 0) content.technicians[idx] = therapist;
  else content.technicians.push(therapist);
  saveContent(content);
  return therapist;
}

export function deleteTherapist(id: string): boolean {
  const content = getContent();
  const before = content.technicians.length;
  content.technicians = content.technicians.filter((t) => t.id !== id);
  if (content.technicians.length === before) return false;
  saveContent(content);
  return true;
}

export function resetContent(): SiteContent {
  const next: SiteContent = { ...loadSeed(), updatedAt: new Date().toISOString() };
  writeJson(CONTENT_FILE, next);
  return next;
}

/* -------- Bookings -------- */

export function getBookings(): Booking[] {
  return readJson<Booking[]>(BOOKINGS_FILE, []);
}

export function getBookingById(id: string): Booking | null {
  return getBookings().find((b) => b.id === id) || null;
}

export function createBooking(input: CreateBookingInput): Booking {
  const therapist = getTherapistById(input.therapistId);
  if (!therapist) throw new Error("Therapist not found");
  if (therapist.active === false) throw new Error("Therapist is inactive");

  const now = new Date().toISOString();
  const booking: Booking = {
    id: `b_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    ...input,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };
  const all = getBookings();
  all.unshift(booking);
  writeJson(BOOKINGS_FILE, all);
  return booking;
}

export function updateBookingStatus(
  id: string,
  status: Booking["status"]
): Booking | null {
  const all = getBookings();
  const idx = all.findIndex((b) => b.id === id);
  if (idx < 0) return null;
  all[idx] = { ...all[idx], status, updatedAt: new Date().toISOString() };
  writeJson(BOOKINGS_FILE, all);
  return all[idx];
}
