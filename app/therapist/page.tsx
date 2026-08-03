import Image from "next/image";
import Link from "next/link";
import { getTherapistById, getTherapists } from "@/lib/store";
import { BookingForm } from "@/components/BookingForm";

export const dynamic = "force-dynamic";

export default async function TherapistPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  const all = getTherapists();
  const therapist = id ? getTherapistById(id) : all[0];

  if (!therapist) {
    return (
      <div className="section">
        <p>Therapist not found.</p>
        <Link href="/">Back home</Link>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="hero" style={{ paddingTop: "1rem" }}>
        <div>
          <span className="badge">{therapist.category}</span>
          <h1>{therapist.name}</h1>
          <p>
            {therapist.role.en}
            <br />
            {therapist.location.en}
          </p>
          <p>
            ★ <strong>{therapist.rating}</strong> · {therapist.reviews} reviews
          </p>
          <Link href="/" className="btn btn-outline">
            All therapists
          </Link>
        </div>
        <div className="hero-visual">
          <Image
            src={therapist.image.startsWith("/") ? therapist.image : `/${therapist.image}`}
            alt={therapist.name}
            width={640}
            height={640}
          />
        </div>
      </div>
      <BookingForm therapists={all} defaultTherapistId={therapist.id} />
    </div>
  );
}
