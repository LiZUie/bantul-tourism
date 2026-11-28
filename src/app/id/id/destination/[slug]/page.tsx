import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DESTINATIONS, getDestinationBySlug } from "@/lib/bantul-data";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destinasi Tidak Ditemukan | Visit Bantul" };
  return {
    title: `${dest.name} | Destinasi Visit Bantul`,
    description: dest.summary,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const related = DESTINATIONS.filter((item) => item.slug !== dest.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />

      <main className="wb-container" style={{ paddingBlock: "36px 24px" }}>
        <nav aria-label="Jalur navigasi" style={{ marginBottom: "20px", fontSize: "0.875rem", color: "var(--ink-muted)" }}>
          <Link href="/id/id" style={{ textDecoration: "underline" }}>
            Beranda
          </Link>
          {" / "}
          <Link href="/id/id/destination" style={{ textDecoration: "underline" }}>
            Destinasi
          </Link>
          {" / "}
          <span style={{ color: "var(--navy-900)", fontWeight: 600 }}>{dest.name}</span>
        </nav>

        <div style={{ display: "grid", gap: "12px", marginBottom: "28px" }}>
          <span
            style={{
              display: "inline-flex",
              width: "fit-content",
              padding: "4px 12px",
              borderRadius: "999px",
              background: "var(--paper-soft)",
              border: "1px solid var(--line-soft)",
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "var(--navy-900)",
            }}
          >
            {dest.regionLabel}
          </span>
          <h1 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)" }}>{dest.name}</h1>
          <p style={{ fontSize: "1.125rem", color: "var(--ink-body)", maxWidth: "60ch" }}>{dest.tagline}</p>
        </div>

        <figure style={{ margin: "0 0 40px" }}>
          <div className="wb-rounded-frame" style={{ aspectRatio: "16 / 9" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dest.image} alt={dest.imageAlt} width={1920} height={1080} fetchPriority="high" />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "0.875rem", color: "var(--ink-muted)" }}>
            {dest.imageAlt}
          </figcaption>
        </figure>

        <div className="wb-detail-layout">
          <article style={{ display: "grid", gap: "28px" }}>
            <div>
              <h2 style={{ fontSize: "1.75rem", marginBottom: "12px" }}>Tentang Lokasi Ini</h2>
              <div style={{ display: "grid", gap: "14px", fontSize: "1.02rem" }}>
                {dest.story.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: "1.55rem", marginBottom: "12px" }}>Aktivitas yang Bisa Dilakukan</h2>
              <ul style={{ paddingLeft: "20px", display: "grid", gap: "8px", margin: 0 }}>
                {dest.activities.map((act) => (
                  <li key={act}>{act}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 style={{ fontSize: "1.55rem", marginBottom: "12px" }}>Catatan Kunjungan</h2>
              <ul style={{ paddingLeft: "20px", display: "grid", gap: "8px", margin: 0 }}>
                {dest.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </article>

          <aside
            style={{
              padding: "24px",
              borderRadius: "16px",
              border: "1px solid var(--line-soft)",
              background: "var(--paper-soft)",
              display: "grid",
              gap: "16px",
            }}
          >
            <h3 style={{ fontSize: "1.35rem" }}>Informasi Praktis</h3>
            <table className="wb-spec-table">
              <tbody>
                <tr>
                  <th>Kecamatan</th>
                  <td>{dest.district}</td>
                </tr>
                <tr>
                  <th>Kategori</th>
                  <td>{dest.experienceLabel}</td>
                </tr>
                <tr>
                  <th>Jam Kunjungan</th>
                  <td>{dest.openHours}</td>
                </tr>
                <tr>
                  <th>Waktu Terbaik</th>
                  <td>{dest.bestTime}</td>
                </tr>
                <tr>
                  <th>Jarak dari Kota</th>
                  <td>{dest.distanceFromCity}</td>
                </tr>
                <tr>
                  <th>Estimasi Tarif</th>
                  <td>{dest.entryEstimate}</td>
                </tr>
              </tbody>
            </table>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${dest.lat},${dest.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="wb-btn wb-btn--outline"
            >
              Buka Lokasi di Google Maps
            </a>
            <Link href="/id/id/destination" className="wb-btn wb-btn--primary">
              Kembali ke Semua Destinasi
            </Link>
          </aside>
        </div>

        <section style={{ paddingBlock: "64px 20px" }} aria-labelledby="heading-destinasi-lainnya">
          <div className="wb-flanked-heading">
            <h2 id="heading-destinasi-lainnya">Destinasi Terdekat Lainnya</h2>
          </div>

          <div className="wb-photo-grid-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/id/id/destination/${item.slug}`}
                className="wb-photo-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.imageAlt} width={1280} height={960} loading="lazy" />
                <div className="wb-photo-card__overlay">
                  <span className="wb-photo-card__title">{item.name}</span>
                  <span className="wb-photo-card__sub">{item.regionLabel}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
