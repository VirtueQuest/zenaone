import Image from "next/image";
import Link from "next/link";
import { getContent, getTherapists } from "@/lib/store";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const content = getContent();
  const therapists = getTherapists();
  const hero = content.hero;

  return (
    <>
      <section className="hero">
        <div>
          <span className="badge">{hero.badge.en}</span>
          <h1>{hero.title.en}</h1>
          <p>{hero.description.en}</p>
          <div className="hero-stats">
            <span>
              <strong>{hero.rating}</strong> rating
            </span>
            <span>
              <strong>{hero.bookings}</strong> bookings
            </span>
          </div>
          <div className="hero-actions">
            <a className="btn" href="#book">
              Book a session
            </a>
            <a className="btn btn-outline" href="#therapists">
              Browse therapists
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <Image
            src="/hero-massage.png"
            alt="Professional home massage"
            width={640}
            height={800}
            priority
          />
        </div>
      </section>

      <section className="section" id="services">
        <div className="section-head">
          <h2>Our services</h2>
          <p>Massage, spa, beauty and therapeutic care at your door</p>
        </div>
        <div className="services">
          <div className="service-card">Massage</div>
          <div className="service-card">Spa</div>
          <div className="service-card">Beauty</div>
          <div className="service-card">Therapy</div>
        </div>
      </section>

      <section className="section" id="therapists">
        <div className="section-head">
          <h2>Featured therapists</h2>
          <p>Verified professionals near you</p>
        </div>
        <div className="grid">
          {therapists.map((t) => (
            <article className="card" key={t.id}>
              <Image
                className="card-img"
                src={t.image.startsWith("/") ? t.image : `/${t.image}`}
                alt={t.name}
                width={400}
                height={400}
              />
              <div className="card-body">
                <span className="badge">{t.category}</span>
                <h3>{t.name}</h3>
                <div className="card-meta">{t.role.en}</div>
                <div className="card-meta">{t.location.en}</div>
                <div className="card-footer">
                  <span>
                    ★ {t.rating} · {t.reviews}
                  </span>
                  <Link className="btn" href={`/therapist?id=${t.id}`} style={{ padding: "0.4rem 0.85rem", fontSize: "0.85rem" }}>
                    Profile
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <HomeClient therapists={therapists} />
      </section>
    </>
  );
}
