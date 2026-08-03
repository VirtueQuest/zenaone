export type Lang = "en" | "zh" | "vi";
export type Localized = Record<Lang, string>;
export type TechCategory = "massage" | "spa" | "beauty" | "therapy";

export interface Therapist {
  id: string;
  name: string;
  image: string;
  category: TechCategory;
  rating: number;
  reviews: number;
  role: Localized;
  location: Localized;
  active?: boolean;
  phone?: string;
  bio?: Localized;
}

export interface HeroContent {
  badge: Localized;
  title: Localized;
  description: Localized;
  rating: string;
  bookings: string;
}

export interface SiteContent {
  version: number;
  updatedAt: string;
  hero: HeroContent;
  technicians: Therapist[];
}

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Booking {
  id: string;
  therapistId: string;
  customerName: string;
  customerPhone: string;
  service: string;
  scheduledAt: string;
  address: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingInput {
  therapistId: string;
  customerName: string;
  customerPhone: string;
  service: string;
  scheduledAt: string;
  address: string;
  notes?: string;
}

export interface ApiError {
  error: string;
  code?: string;
}
