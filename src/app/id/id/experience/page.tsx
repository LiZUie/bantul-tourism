import Link from "next/link";
import React from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DESTINATIONS, EXPERIENCE_CATEGORIES, TRAVEL_IDEAS } from "@/lib/bantul-data";

export const metadata = {
  title: "Pengalaman Perjalanan | Visit Bantul",
  description:
    "Panduan pengalaman wisata alam pesisir, hutan pinus Dlingo, kriya gerabah Kasongan, dan kuliner Sate Klathak di Kabupaten Bantul.",
};

const PHOTO_CARDS = [
  {
    title: "Gastronomi",
    subtitle: "Sate klathak tusuk besi & gulai Pleret",
    image: "/images/bantul/sate-klathak.jpg",
    href: "/id/id/destination/sate-klathak-jejeran",
  },
  {
    title: "Laut & Pesisir",
    subtitle: "Parangtritis dan Pantai Goa Cemara",
    image: "/images/bantul/parangtritis.jpg",
    href: "/id/id/destination?pengalaman=alam#hasil-destinasi",
  },
  {
    title: "Hutan & Kabut",
    subtitle: "Mangunan & Puncak Becici",
    image: "/images/bantul/mangunan.jpg",
    href: "/id/id/destination?pengalaman=hutan#hasil-destinasi",
  },
  {
    title: "Petualangan",
    subtitle: "Gumuk Pasir Parangkusumo",
    image: "/images/bantul/gumuk-pasir.jpg",
    href: "/id/id/destination/gumuk-pasir-parangkusumo",
  },
  {
    title: "Budaya & Kriya",
    subtitle: "Kampung terakota Kasongan",
    image: "/images/bantul/kasongan.jpg",
    href: "/id/id/destination/desa-wisata-kasongan",
  },
  {
    title: "Warisan",
    subtitle: "Kompleks Pajimatan Imogiri",
    image: "/images/bantul/imogiri.jpg",
    href: "/id/id/destination/makam-raja-raja-imogiri",
  },
];

export default function ExperiencePage() {
  return (
    <>
      <SiteHeader transparentOverHero />

      <main>
        {/* Atmospheric Centered Hero over Imogiri brick gateway matching Screenshot 6 */}
        <section className="wb-hero-full wb-hero-full--compact" aria-label="Pengalaman di Bantul">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bantul/imogiri.jpg"
            alt="Gapura bata merah Pajimatan Imogiri Bantul"
            width={1920}
            height={1080}
            fetchPriority="high"
            className="wb-hero-full__bg"
          />
          <div className="wb-hero-full__scrim" aria-hidden="true" />
          <div className="wb-hero-full__content">
            <h1>Pengalaman</h1>
            <p className="wb-hero-full__lead">
              Ragam suasana dari deburan ombak pantai selatan hingga tenangnya bengkel tanah liat dan hutan pinus Bantul.
            </p>
          </div>
        </section>

        {/* Flanked Rule Heading + 6 Overlay Photo Cards matching Screenshot 5 & 6 */}
        <section style={{ paddingBlock: "72px", background: "var(--paper-pure)" }} aria-labelledby="heading-pengalaman-perjalanan-page">
          <div className="wb-container">
            <div className="wb-flanked-heading">
              <h2 id="heading-pengalaman-perjalanan-page">Pengalaman Perjalanan</h2>
            </div>

            <div className="wb-photo-grid-3">
              {PHOTO_CARDS.map((card) => (
                <Link key={card.title} href={card.href} className="wb-photo-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.image} alt={card.title} width={1280} height={960} />
                  <div className="wb-photo-card__overlay">
                    <span className="wb-photo-card__title">{card.title}</span>
                    <span className="wb-photo-card__sub">{card.subtitle}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Detail Jalur & Rute Harian */}
        <section style={{ paddingBlock: "64px", background: "var(--paper-soft)" }} aria-labelledby="heading-itinerary-bantul">
          <div className="wb-container" style={{ display: "grid", gap: "32px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
              <h2 id="heading-itinerary-bantul" style={{ fontSize: "clamp(1.75rem, 3vw, 2.3rem)" }}>
                Panduan Rute &amp; Kategori
              </h2>
              <Link href="/id/id/destination" className="wb-btn wb-btn--primary">
                Pilih Destinasi di Peta
              </Link>
            </div>

            <div style={{ display: "grid", gap: "18px" }}>
              {EXPERIENCE_CATEGORIES.map((cat) => {
                const items = DESTINATIONS.filter((d) => d.experienceId === cat.id);
                return (
                  <div
                    key={cat.id}
                    style={{
                      padding: "24px",
                      borderRadius: "14px",
                      border: "1px solid var(--line-soft)",
                      background: "var(--paper-pure)",
                      display: "grid",
                      gap: "10px",
                    }}
                  >
                    <h3 style={{ fontSize: "1.45rem" }}>{cat.title}</h3>
                    <p>{cat.description}</p>
                    <p style={{ fontSize: "0.875rem", color: "var(--ink-muted)" }}>
                      Jalur utama: {cat.routeHint}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "6px" }}>
                      {items.map((dest) => (
                        <Link
                          key={dest.slug}
                          href={`/id/id/destination/${dest.slug}`}
                          className="wb-btn wb-btn--outline"
                          style={{ minHeight: "40px", fontSize: "0.875rem" }}
                        >
                          {dest.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ paddingTop: "12px", overflowX: "auto" }}>
              <table className="wb-spec-table">
                <thead>
                  <tr>
                    <th>Rekomendasi Rute</th>
                    <th>Durasi</th>
                    <th>Titik Singgah</th>
                  </tr>
                </thead>
                <tbody>
                  {TRAVEL_IDEAS.map((idea) => (
                    <tr key={idea.slug}>
                      <td style={{ fontWeight: 600, color: "var(--navy-900)" }}>{idea.title}</td>
                      <td>{idea.duration}</td>
                      <td>{idea.stops.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
