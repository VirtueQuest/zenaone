"use client";

import { BookingForm } from "./BookingForm";
import type { Therapist } from "@/types";

export function HomeClient({ therapists }: { therapists: Therapist[] }) {
  return <BookingForm therapists={therapists} />;
}
