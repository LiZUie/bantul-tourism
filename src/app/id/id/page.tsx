"use client";

import Link from "next/link";
import React from "react";
import { Reveal } from "@/components/Reveal";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DESTINATIONS, REGION_ZONES, SEASON_EVENTS, TRAVEL_IDEAS } from "@/lib/bantul-data";
import { useSiteLocale } from "@/lib/locale-context";

const PHOTO_EXPERIENCE_TILES = [
  {
    titleId: "Gastronomi",
    titleEn: "Gastronomy",
    subId: "Sate Klathak & kuliner Jejeran",
    subEn: "Sate Klathak & Jejeran local dining",
    image: "/images/bantul/sate-klathak.jpg",
    href: "/id/id/destination/sate-klathak-jejeran",
  },
  {
    titleId: "Laut & Pesisir",
    titleEn: "Marine & Coastline",
    subId: "Pantai Parangtritis hingga Goa Cemara",
    subEn: "Parangtritis Beach to Goa Cemara",
    image: "/images/bantul/parangtritis.jpg",
    href: "/id/id/destination?pengalaman=alam#hasil-destinasi",
  },
  {
    titleId: "Hutan & Kabut",
    titleEn: "Forest & Highlands",
    subId: "Kanopi pinus Dlingo & Puncak Becici",
    subEn: "Mangunan pine canopy & Puncak Becici",
    image: "/images/bantul/mangunan.jpg",
    href: "/id/id/destination?pengalaman=hutan#hasil-destinasi",
  },
  {
    titleId: "Petualangan",
    titleEn: "Adventure",
    subId: "Seluncur pasir di Gumuk Pasir Parangkusumo",
    subEn: "Sandboarding on Parangkusumo dunes",
    image: "/images/bantul/gumuk-pasir.jpg",
    href: "/id/id/destination/gumuk-pasir-parangkusumo",
  },
  {
    titleId: "Budaya & Kriya",
    titleEn: "Art & Craft",
    subId: "Roda putar gerabah Desa Wisata Kasongan",
    subEn: "Pottery wheels at Kasongan Village",
    image: "/images/bantul/kasongan.jpg",
    href: "/id/id/destination/desa-wisata-kasongan",
  },
  {
    titleId: "Warisan",
    titleEn: "Heritage",
    subId: "Tangga batu dan gapura Pajimatan Imogiri",
    subEn: "Historic brick gates at Imogiri",
    image: "/images/bantul/imogiri.jpg",
    href: "/id/id/destination/makam-raja-raja-imogiri",
  },
];

export default function BantulHomePage() {
  const { locale } = useSiteLocale();
  const isEn = locale === "en";
  const featuredDestinations = DESTINATIONS.slice(0, 6);

  return (
    <>
      <SiteHeader transparentOverHero />

      <main>
        <section className="wb-hero-full" aria-label="Selamat datang di Visit Bantul">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bantul/parangtritis.jpg"
            alt="Panorama senja Pantai Parangtritis Bantul menghadap Samudra Hindia"
            width={1920}
            height={1080}
            fetchPriority="high"
            className="wb-hero-full__bg"
          />
          <div className="wb-hero-full__scrim" aria-hidden="true" />

          <div className="wb-hero-full__content">
            <h1>Wonderful Bantul</h1>
            <p className="wb-hero-full__lead">
              {isEn
                ? "From Indian Ocean surf in Parangtritis and misty Mangunan pines to the pottery kilns of Kasongan."
                : "Dari ombak Samudra Hindia di Parangtritis, kabut pagi Hutan Pinus Mangunan, hingga kampung gerabah Kasongan."}
            </p>
            <div className="wb-hero-full__actions">
              <Link href="/id/id/destination" className="wb-btn wb-btn--white">
                {isEn ? "Explore Destinations" : "Jelajahi Destinasi"}
              </Link>
              <Link href="/id/id/experience" className="wb-btn wb-btn--glass">
                {isEn ? "Browse Experiences" : "Ragam Pengalaman"}
              </Link>
            </div>
          </div>
        </section>

        <section className="wb-mist-band" aria-labelledby="heading-wonderful-destinations">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bantul/mangunan.jpg"
            alt=""
            aria-hidden="true"
            className="wb-mist-band__bg"
          />
          <div className="wb-mist-band__fade" aria-hidden="true" />

          <div className="wb-container wb-mist-band__inner">
            <Reveal>
              <div className="wb-flanked-heading">
                <h2 id="heading-wonderful-destinations">
                  {isEn ? "Featured Destinations in Bantul" : "Destinasi Unggulan Bantul"}
                </h2>
              </div>
            </Reveal>

            <div className="wb-photo-grid-3">
              {featuredDestinations.map((dest, idx) => (
                <Reveal key={dest.slug} delayMs={idx * 60}>
                  <Link
                    href={`/id/id/destination/${dest.slug}`}
                    className="wb-photo-card"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={dest.image}
                      alt={dest.imageAlt}
                      width={1280}
                      height={960}
                      loading="lazy"
                    />
                    <div className="wb-photo-card__overlay">
                      <span className="wb-photo-card__title">{dest.name}</span>
                      <span className="wb-photo-card__sub">
                        {dest.regionLabel} — {dest.district}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div style={{ marginTop: "32px", textAlign: "center" }}>
              <Link href="/id/id/destination" className="wb-btn wb-btn--primary">
                {isEn ? "Open Interactive Map & Directory" : "Buka Peta & Direktori Destinasi"}
              </Link>
            </div>
          </div>
        </section>

        <section id="kampanye" style={{ paddingBlock: "76px", background: "var(--paper-pure)" }} aria-labelledby="heading-kampanye">
          <Reveal>
            <div className="wb-container wb-campaign-grid">
              <div style={{ display: "grid", gap: "20px" }}>
                <h2 id="heading-kampanye" className="wb-campaign-title">
                  {isEn ? "Revealing the Wonders of Bantul" : "Kampanye Mengungkap Keindahan Bantul"}
                </h2>
                <p>
                  {isEn
                    ? "Visit Bantul connects travelers to four distinct corridors south of Yogyakarta: the volcanic coastline of Kretek and Sanden, Misty Dlingo Highlands, Kasongan pottery workshops, and royal Imogiri cuisine."
                    : "Visit Bantul menghubungkan wisatawan dengan empat koridor utama Daerah Istimewa Yogyakarta bagian selatan: pesisir samudra di Kretek dan Sanden, dataran tinggi pinus Dlingo, bengkel kriya Kasongan, serta jalur kuliner dan warisan Mataram di Imogiri."}
                </p>
                <p>
                  {isEn
                    ? "Every guide includes distance from downtown Yogyakarta, ideal visiting windows, and full-day routes."
                    : "Setiap tujuan dikurasi lengkap dengan jarak tempuh dari kota, waktu kunjungan terbaik, dan saran rute satu hari agar perjalanan dari pagi hingga senja terasa terarah."}
                </p>
                <div style={{ paddingTop: "8px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link href="/id/id/destination?wilayah=dlingo#hasil-destinasi" className="wb-btn wb-btn--primary">
                    {isEn ? "Dlingo Highlands" : "Rute Perbukitan Dlingo"}
                  </Link>
                  <Link href="/id/id/destination?wilayah=pesisir#hasil-destinasi" className="wb-btn wb-btn--outline">
                    {isEn ? "Southern Coastline" : "Lihat Pesisir Selatan"}
                  </Link>
                </div>
              </div>

              <div className="wb-rounded-frame" style={{ aspectRatio: "4 / 3" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/bantul/gumuk-pasir.jpg"
                  alt="Hamparan Gumuk Pasir Parangkusumo di pesisir selatan Bantul"
                  width={1280}
                  height={960}
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
        </section>

        <section style={{ paddingBlock: "76px", background: "var(--paper-soft)" }} aria-labelledby="heading-pengalaman-perjalanan">
          <div className="wb-container">
            <Reveal>
              <div className="wb-flanked-heading">
                <h2 id="heading-pengalaman-perjalanan">
                  {isEn ? "Travel Experiences" : "Pengalaman Perjalanan"}
                </h2>
              </div>
            </Reveal>

            <div className="wb-photo-grid-3">
              {PHOTO_EXPERIENCE_TILES.map((tile, idx) => (
                <Reveal key={tile.titleId} delayMs={idx * 60}>
                  <Link href={tile.href} className="wb-photo-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.image} alt={isEn ? tile.titleEn : tile.titleId} width={1280} height={960} loading="lazy" />
                    <div className="wb-photo-card__overlay">
                      <span className="wb-photo-card__title">{isEn ? tile.titleEn : tile.titleId}</span>
                      <span className="wb-photo-card__sub">{isEn ? tile.subEn : tile.subId}</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agenda" style={{ paddingBlock: "76px", background: "var(--paper-pure)" }} aria-labelledby="heading-wilayah-agenda">
          <Reveal>
            <div className="wb-container" style={{ display: "grid", gap: "40px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
                <div>
                  <h2 id="heading-wilayah-agenda" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}>
                    {isEn ? "Regions & Seasonal Calendar" : "Temukan Wilayah & Agenda Bantul"}
                  </h2>
                  <p style={{ marginTop: "8px", color: "var(--ink-muted)" }}>
                    {isEn
                      ? "Pick a corridor to open its pins directly on the interactive Bantul map."
                      : "Pilih wilayah tujuan pada direktori atau cek perkiraan agenda tradisi tahunan Bantul."}
                  </p>
                </div>
                <Link href="/id/id/destination" className="wb-btn wb-btn--outline">
                  {isEn ? "All Regions & Map" : "Semua Wilayah & Peta"}
                </Link>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
                {REGION_ZONES.map((zone) => (
                  <Link
                    key={zone.id}
                    href={`/id/id/destination?wilayah=${zone.id}#hasil-destinasi`}
                    style={{
                      display: "grid",
                      gap: "6px",
                      padding: "20px",
                      borderRadius: "14px",
                      border: "1px solid var(--line-soft)",
                      background: "var(--paper-soft)",
                    }}
                  >
                    <small style={{ color: "var(--ink-muted)", fontWeight: 600 }}>{zone.subtitle}</small>
                    <h3 style={{ fontSize: "1.3rem" }}>{zone.name}</h3>
                    <p style={{ fontSize: "0.875rem", color: "var(--ink-body)" }}>{zone.highlights}</p>
                  </Link>
                ))}
              </div>

              <div style={{ overflowX: "auto" }}>
                <table className="wb-spec-table">
                  <thead>
                    <tr>
                      <th>{isEn ? "Timing / Duration" : "Waktu / Durasi"}</th>
                      <th>{isEn ? "Event or Route Idea" : "Agenda atau Ide Rute"}</th>
                      <th>{isEn ? "Notes" : "Keterangan"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TRAVEL_IDEAS.map((idea) => (
                      <tr key={idea.slug}>
                        <td style={{ fontWeight: 600, color: "var(--navy-900)" }}>{idea.duration}</td>
                        <td style={{ fontWeight: 600, color: "var(--navy-900)" }}>{idea.title}</td>
                        <td>{idea.stops.join(", ")}</td>
                      </tr>
                    ))}
                    {SEASON_EVENTS.map((ev) => (
                      <tr key={ev.name}>
                        <td style={{ fontWeight: 600, color: "var(--navy-900)" }}>{ev.month}</td>
                        <td style={{ fontWeight: 600, color: "var(--navy-900)" }}>{ev.name}</td>
                        <td>{ev.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
