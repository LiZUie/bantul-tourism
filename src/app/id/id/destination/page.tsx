import Link from "next/link";
import React from "react";
import { DestinationExplorer } from "@/components/DestinationExplorer";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DESTINATIONS } from "@/lib/bantul-data";

export const metadata = {
  title: "Destinasi Bantul | Visit Bantul",
  description:
    "Jelajahi daftar lengkap destinasi wisata Kabupaten Bantul berdasarkan wilayah pesisir, perbukitan Dlingo, kampung kriya Kasongan, dan kuliner lokal.",
};

export default async function DestinationDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; wilayah?: string; pengalaman?: string }>;
}) {
  const params = await searchParams;
  const topFour = DESTINATIONS.slice(0, 4);

  return (
    <>
      <SiteHeader transparentOverHero />

      <main>
        <section className="wb-hero-full wb-hero-full--compact" aria-label="Destinasi Bantul">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bantul/gumuk-pasir.jpg"
            alt="Bentang pasir Gumuk Pasir Parangkusumo di Kabupaten Bantul"
            width={1920}
            height={1080}
            fetchPriority="high"
            className="wb-hero-full__bg"
          />
          <div className="wb-hero-full__scrim" aria-hidden="true" />
          <div className="wb-hero-full__content">
            <h1>Destinasi</h1>
            <p className="wb-hero-full__lead">
              Peta wilayah, pantai selatan, hutan pinus Mangunan, dan sentra kriya Kasongan dalam satu direktori Bantul.
            </p>
          </div>
        </section>

        <DestinationExplorer
          initialQuery={params.q ?? ""}
          initialRegion={params.wilayah ?? "semua"}
          initialExperience={params.pengalaman ?? "semua"}
        />

        <section className="wb-container" style={{ paddingBlock: "32px 24px" }} aria-labelledby="heading-indeks-cepat">
          <div className="wb-flanked-heading">
            <h2 id="heading-indeks-cepat">Destinasi Teratas</h2>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="wb-spec-table">
              <thead>
                <tr>
                  <th>Destinasi</th>
                  <th>Kecamatan</th>
                  <th>Jarak dari Pusat Kota</th>
                  <th>Waktu Kunjungan Terbaik</th>
                </tr>
              </thead>
              <tbody>
                {topFour.map((item) => (
                  <tr key={item.slug}>
                    <td style={{ fontWeight: 600, color: "var(--navy-900)" }}>
                      <Link href={`/id/id/destination/${item.slug}`} style={{ textDecoration: "underline" }}>
                        {item.name}
                      </Link>
                    </td>
                    <td>{item.district}</td>
                    <td>{item.distanceFromCity}</td>
                    <td>{item.bestTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
