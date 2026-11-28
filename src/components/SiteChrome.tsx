"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, Menu, Search, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSiteLocale } from "@/lib/locale-context";

const INFO_CARDS = [
  {
    titleId: "Berita & Agenda Bantul",
    titleEn: "Bantul News & Calendar",
    subId: "Upacara Labuhan, Pekan Kriya Kasongan, & Festival Layang",
    subEn: "Labuhan ceremony, Kasongan Pottery Week, & Kite Festival",
    href: "/id/id#agenda",
    image: "/images/bantul/parangtritis.jpg",
  },
  {
    titleId: "Informasi Umum Wisata",
    titleEn: "General Visitor Guide",
    subId: "Akses jalan selatan, jam operasional, & kontak darurat",
    subEn: "Southern routes, opening hours, & visitor notes",
    href: "/id/id/destination",
    image: "/images/bantul/mangunan.jpg",
  },
  {
    titleId: "Panduan Kriya & Kuliner",
    titleEn: "Craft & Culinary Trail",
    subId: "Belanja gerabah Kasongan hingga wisata malam Jejeran",
    subEn: "Kasongan clay workshops to evening Sate Klathak",
    href: "/id/id/experience",
    image: "/images/bantul/kasongan.jpg",
  },
  {
    titleId: "Peta Wilayah Bantul",
    titleEn: "Interactive Bantul Map",
    subId: "Pesisir Selatan, Perbukitan Dlingo, Imogiri, & Sewon",
    subEn: "Southern Coast, Dlingo Hills, Imogiri, & Kasongan",
    href: "/id/id/destination#peta-bantul",
    image: "/images/bantul/imogiri.jpg",
  },
];

export function SiteHeader({ transparentOverHero = false }: { transparentOverHero?: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, setLocale } = useSiteLocale();

  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isEn = locale === "en";

  useEffect(() => {
    if (!transparentOverHero) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentOverHero]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const clean = query.trim();
    const target = clean
      ? `/id/id/destination?q=${encodeURIComponent(clean)}#hasil-destinasi`
      : "/id/id/destination";
    setInfoOpen(false);
    setMobileOpen(false);
    router.push(target);
  }

  const headerClass = !transparentOverHero
    ? "wb-header wb-header--solid"
    : scrolled || infoOpen || mobileOpen
      ? "wb-header wb-header--scrolled"
      : "wb-header wb-header--overlay";

  return (
    <>
      <header className={headerClass}>
        <div className="wb-container wb-header__inner">
          <Link href="/id/id" className="wb-brand" aria-label="Beranda Visit Bantul">
            Visit Bantul
          </Link>

          <nav aria-label="Navigasi utama" className="wb-nav">
            <Link
              href="/id/id/destination"
              className="wb-nav-item"
              aria-current={pathname.startsWith("/id/id/destination") ? "page" : undefined}
            >
              {isEn ? "Destinations" : "Destinasi"}
            </Link>
            <Link
              href="/id/id/experience"
              className="wb-nav-item"
              aria-current={pathname.startsWith("/id/id/experience") ? "page" : undefined}
            >
              {isEn ? "Experiences" : "Pengalaman"}
            </Link>
            <Link href="/id/id#kampanye" className="wb-nav-item">
              {isEn ? "Plan Your Trip" : "Rencanakan Perjalanan"}
            </Link>
            <button
              type="button"
              className="wb-nav-item"
              aria-expanded={infoOpen}
              aria-controls="wb-info-drawer"
              onClick={() => {
                setInfoOpen((prev) => !prev);
                setLocaleOpen(false);
              }}
            >
              <span>{isEn ? "Information" : "Informasi"}</span>
              <ChevronDown size={15} />
            </button>
          </nav>

          <div className="wb-right-tools">
            <div className="wb-locale-wrap">
              <button
                type="button"
                className="wb-locale-badge"
                aria-expanded={localeOpen}
                aria-label="Pilih bahasa situs"
                onClick={() => {
                  setLocaleOpen((prev) => !prev);
                  setInfoOpen(false);
                }}
              >
                <span className="wb-flag" aria-hidden="true" />
                <span>{isEn ? "ID-EN" : "ID-ID"}</span>
                <ChevronDown size={13} />
              </button>

              {localeOpen ? (
                <div className="wb-locale-menu" role="menu" aria-label="Pilih bahasa situs">
                  <p style={{ fontSize: "0.75rem", color: "var(--ink-muted)", padding: "2px 8px 4px" }}>
                    {isEn
                      ? "Site region & language preference (not GPS tracking):"
                      : "Pemilih wilayah & bahasa situs (bukan pelacak lokasi Anda):"}
                  </p>
                  <button
                    type="button"
                    role="menuitem"
                    aria-current={locale === "id" ? "true" : undefined}
                    onClick={() => {
                      setLocale("id");
                      setLocaleOpen(false);
                    }}
                    className="wb-locale-opt"
                  >
                    <span>ID-ID · Bahasa Indonesia</span>
                    {locale === "id" ? <Check size={15} /> : null}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    aria-current={locale === "en" ? "true" : undefined}
                    onClick={() => {
                      setLocale("en");
                      setLocaleOpen(false);
                    }}
                    className="wb-locale-opt"
                  >
                    <span>ID-EN · English</span>
                    {locale === "en" ? <Check size={15} /> : null}
                  </button>
                </div>
              ) : null}
            </div>

            <form onSubmit={submitSearch} role="search" className="wb-search-pill">
              <label htmlFor="wb-header-search" className="sr-only">
                Cari destinasi di Bantul
              </label>
              <input
                id="wb-header-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isEn ? "Search destinations..." : "Cari destinasi..."}
                className="wb-search-input"
              />
              <button type="submit" className="wb-icon-btn" aria-label="Cari destinasi">
                <Search size={16} />
              </button>
            </form>
          </div>

          <button
            type="button"
            className="wb-mobile-btn"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="wb-mobile-drawer">
            <Link href="/id/id/destination" onClick={() => setMobileOpen(false)} style={{ fontWeight: 600 }}>
              {isEn ? "Destinations" : "Destinasi Bantul"}
            </Link>
            <Link href="/id/id/experience" onClick={() => setMobileOpen(false)} style={{ fontWeight: 600 }}>
              {isEn ? "Experiences" : "Ragam Pengalaman"}
            </Link>
            <Link href="/id/id#kampanye" onClick={() => setMobileOpen(false)} style={{ fontWeight: 600 }}>
              {isEn ? "Plan Your Trip" : "Rencanakan Perjalanan"}
            </Link>
            <Link href="/id/id#agenda" onClick={() => setMobileOpen(false)} style={{ fontWeight: 600 }}>
              {isEn ? "Information & Calendar" : "Informasi & Agenda"}
            </Link>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <button
                type="button"
                className="wb-chip"
                aria-pressed={locale === "id"}
                onClick={() => setLocale("id")}
              >
                ID-ID
              </button>
              <button
                type="button"
                className="wb-chip"
                aria-pressed={locale === "en"}
                onClick={() => setLocale("en")}
              >
                ID-EN
              </button>
            </div>
            <form onSubmit={submitSearch} role="search" style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isEn ? "Search Parangtritis, Mangunan..." : "Cari Parangtritis, Mangunan..."}
                className="wb-search-input"
                style={{ flex: 1, width: "100%" }}
              />
              <button type="submit" className="wb-btn wb-btn--primary" style={{ minHeight: "40px" }}>
                {isEn ? "Go" : "Cari"}
              </button>
            </form>
          </div>
        ) : null}
      </header>

      {infoOpen ? (
        <div
          id="wb-info-drawer"
          className="wb-info-drawer"
          style={{ animation: "wbSlideDown 200ms ease-out" }}
          role="region"
          aria-label="Panel informasi wisata"
        >
          <div className="wb-container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 600 }}>
                {isEn ? "Bantul Visitor Information" : "Informasi Wisata Bantul"}
              </h2>
              <button
                type="button"
                className="wb-btn wb-btn--outline"
                style={{ minHeight: "40px", paddingInline: "14px" }}
                onClick={() => setInfoOpen(false)}
              >
                <X size={16} />
                <span>{isEn ? "Close" : "Tutup"}</span>
              </button>
            </div>

            <div className="wb-info-grid">
              {INFO_CARDS.map((card) => (
                <Link
                  key={card.titleId}
                  href={card.href}
                  className="wb-photo-card"
                  style={{ aspectRatio: "16 / 10" }}
                  onClick={() => setInfoOpen(false)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.image} alt={isEn ? card.titleEn : card.titleId} width={800} height={500} />
                  <div className="wb-photo-card__overlay">
                    <span className="wb-photo-card__title" style={{ fontSize: "1.15rem" }}>
                      {isEn ? card.titleEn : card.titleId}
                    </span>
                    <span className="wb-photo-card__sub" style={{ fontSize: "0.78rem" }}>
                      {isEn ? card.subEn : card.subId}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function SiteFooter() {
  const { locale } = useSiteLocale();
  const isEn = locale === "en";

  return (
    <footer className="wb-footer">
      <div className="wb-container">
        <div className="wb-footer-grid">
          <div style={{ display: "grid", gap: "12px", alignContent: "start" }}>
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.65rem", fontWeight: 600, color: "#FFFFFF" }}>
              wonderful bantul
            </p>
            <p style={{ fontSize: "0.9rem", color: "#C9D3EA", maxWidth: "34ch" }}>
              {isEn
                ? "Curated tourism portal for Bantul Regency, Yogyakarta. Built with Visit Indonesia architecture as a portfolio project."
                : "Portal kurasi destinasi Kabupaten Bantul, Daerah Istimewa Yogyakarta. Dibangun dengan referensi struktur Visit Indonesia sebagai proyek portofolio."}
            </p>
          </div>

          <div>
            <p className="wb-footer-title">{isEn ? "Our Website" : "Situs Web Kami"}</p>
            <div className="wb-footer-links">
              <Link href="/id/id">{isEn ? "Home" : "Beranda"} (/id/id)</Link>
              <Link href="/id/id/destination">{isEn ? "Destinations" : "Destinasi"} (/id/id/destination)</Link>
              <Link href="/id/id/experience">{isEn ? "Experiences" : "Pengalaman"} (/id/id/experience)</Link>
            </div>
          </div>

          <div>
            <p className="wb-footer-title">{isEn ? "Bantul Regions" : "Wilayah Bantul"}</p>
            <div className="wb-footer-links">
              <Link href="/id/id/destination?wilayah=pesisir#hasil-destinasi">Pesisir Selatan</Link>
              <Link href="/id/id/destination?wilayah=dlingo#hasil-destinasi">Perbukitan Dlingo</Link>
              <Link href="/id/id/destination?wilayah=kasongan#hasil-destinasi">Kasongan &amp; Sewon</Link>
              <Link href="/id/id/destination?wilayah=imogiri#hasil-destinasi">Imogiri &amp; Jejeran</Link>
            </div>
          </div>

          <div>
            <p className="wb-footer-title">{isEn ? "Featured Places" : "Destinasi Populer"}</p>
            <div className="wb-footer-links">
              <Link href="/id/id/destination/pantai-parangtritis">Pantai Parangtritis</Link>
              <Link href="/id/id/destination/hutan-pinus-mangunan">Hutan Pinus Mangunan</Link>
              <Link href="/id/id/destination/desa-wisata-kasongan">Desa Wisata Kasongan</Link>
              <Link href="/id/id/destination/sate-klathak-jejeran">Sate Klathak Jejeran</Link>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "42px",
            paddingTop: "20px",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "12px",
            fontSize: "0.82rem",
            color: "#A7B5D4",
          }}
        >
          <span>Visit Bantul • {isEn ? "South Yogyakarta Tourism Demo" : "Simulasi Portal Pariwisata Yogyakarta Selatan"}</span>
          <span>{isEn ? "Rates & festival dates are portfolio placeholders" : "Data tarif retribusi & jadwal acara bersifat contoh indikatif"}</span>
        </div>
      </div>
    </footer>
  );
}
