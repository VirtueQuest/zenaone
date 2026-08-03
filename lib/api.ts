import type { Booking, CreateBookingInput, SiteContent, Therapist } from "@/types";

export async function fetchContent(): Promise<SiteContent> {
  const res = await fetch("/api/content", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load content");
  return res.json();
}

export async function fetchTherapists(category?: string): Promise<Therapist[]> {
  const q = category ? `?category=${encodeURIComponent(category)}` : "";
  const res = await fetch(`/api/therapists${q}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load therapists");
  const data = await res.json();
  return data.data || [];
}

export async function createBooking(input: CreateBookingInput): Promise<Booking> {
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Booking failed");
  return data.data;
}

export async function adminLogin(password: string): Promise<string> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Login failed");
  return data.token as string;
}
