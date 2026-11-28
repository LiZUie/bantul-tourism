"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import {
  EXPERIENCE_CATEGORIES,
  filterDestinations,
  REGION_ZONES,
} from "@/lib/bantul-data";
import { useSiteLocale } from "@/lib/locale-context";

const BantulLeafletMap = dynamic(
  () => import("./BantulLeafletMap").then((mod) => mod.BantulLeafletMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="wb-map-panel"
        style={{ height: "418px", display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <p style={{ color: "var(--ink-muted)", fontSize: "0.9rem" }}>Memuat peta interaktif Bantul...</p>
      </div>
    ),
  },
);

interface DestinationExplorerProps {
  initialQuery?: string;
  initialRegion?: string;
  initialExperience?: string;
}

export function DestinationExplorer({
  initialQuery = "",
  initialRegion = "semua",
  initialExperience = "semua",
}: DestinationExplorerProps) {
  const { locale } = useSiteLocale();
  const isEn = locale === "en";

  const [prevProps, setPrevProps] = useState({ initialQuery, initialRegion, initialExperience });
  const [query, setQuery] = useState(initialQuery);
  const [region, setRegion] = useState(initialRegion || "semua");
  const [experience, setExperience] = useState(initialExperience || "semua");

  if (
    prevProps.initialQuery !== initialQuery ||
    prevProps.initialRegion !== initialRegion ||
    prevProps.initialExperience !== initialExperience
  ) {
    setPrevProps({ initialQuery, initialRegion, initialExperience });
    setQuery(initialQuery);
    setRegion(initialRegion || "semua");
    setExperience(initialExperience || "semua");
  }

  useEffect(() => {
    if (
      (initialRegion && initialRegion !== "semua") ||
      (initialExperience && initialExperience !== "semua") ||
      Boolean(initialQuery)
    ) {
      const target = document.getElementById("hasil-destinasi");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [initialQuery, initialRegion, initialExperience]);

  const results = useMemo(
    () => filterDestinations({ query, region, experience }),
    [query, region, experience],
  );

  function syncUrl(nextQuery: string, nextRegion: string, nextExp: string) {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextRegion !== "semua") params.set("wilayah", nextRegion);
    if (nextExp !== "semua") params.set("pengalaman", nextExp);
    const qs = params.toString();
    const nextUrl = qs ? `/id/id/destination?${qs}` : "/id/id/destination";
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", nextUrl);
    }
  }

  function handleRegionPick(nextRegion: string) {
    setRegion(nextRegion);
    syncUrl(query, nextRegion, experience);
  }

  function handleExperiencePick(nextExp: string) {
    setExperience(nextExp);
    syncUrl(query, region, nextExp);
  }

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    syncUrl(nextQuery, region, experience);
  }

  const activeZone = REGION_ZONES.find((z) => z.id === region);
  const activeExp = EXPERIENCE_CATEGORIES.find((c) => c.id === experience);

  return (
    <section id="peta-bantul" className="wb-container" style={{ paddingBlock: "48px 32px", scrollMarginTop: "96px" }}>
      <div className="wb-explorer-split">
        <div style={{ display: "grid", gap: "14px" }}>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
            {isEn ? "Interactive Bantul Region Map" : "Peta Interaktif Wilayah Bantul"}
          </h2>
          <p>
            {isEn
              ? "Zoom, switch between street and satellite layers, or click any destination pin on the live Bantul map."
              : "Geser, perbesar, ubah tampilan Peta Jalan atau Satelit, atau klik langsung pin destinasi di wilayah Kabupaten Bantul."}
          </p>
          <div
            style={{
              padding: "18px",
              borderRadius: "12px",
              border: "1px solid var(--line-soft)",
              background: "var(--paper-soft)",
            }}
          >
            <p style={{ fontWeight: 700, color: "var(--navy-900)" }}>
              {activeZone ? activeZone.name : isEn ? "All Bantul Regions" : "Seluruh Wilayah Bantul"}
              {activeExp ? ` · ${activeExp.title}` : ""}
            </p>
            <p style={{ fontSize: "0.9rem", marginTop: "4px" }}>
              {activeZone
                ? `${activeZone.subtitle}: ${activeZone.highlights}.`
                : isEn
                  ? "Showing curated landmarks across all four Bantul tourism corridors."
                  : "Menampilkan delapan destinasi kurasi lintas empat koridor wisata."}
            </p>
          </div>
        </div>

        <BantulLeafletMap
          filteredDestinations={results}
          selectedRegion={region}
          onSelectRegion={handleRegionPick}
        />
      </div>

      <div
        id="hasil-destinasi"
        style={{
          marginTop: "36px",
          display: "grid",
          gap: "18px",
          paddingTop: "28px",
          borderTop: "1px solid var(--line-soft)",
          scrollMarginTop: "92px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
          <div style={{ display: "grid", gap: "6px" }}>
            <label htmlFor="dest-search-input" style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--navy-900)" }}>
              {isEn ? "Search destination or district" : "Cari destinasi atau kecamatan"}
            </label>
            <input
              id="dest-search-input"
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={isEn ? "Try Parangtritis, Mangunan, Kasongan..." : "Misal Parangtritis, Mangunan, Kasongan..."}
              className="wb-search-input"
              style={{ width: "min(360px, 100%)" }}
            />
          </div>

          <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--navy-900)" }}>
            {isEn ? `Showing ${results.length} destinations` : `Menampilkan ${results.length} destinasi`}
          </p>
        </div>

        <div className="wb-chip-row" aria-label="Filter wilayah">
          <button
            type="button"
            aria-pressed={region === "semua"}
            onClick={() => handleRegionPick("semua")}
            className="wb-chip"
          >
            {isEn ? "All Regions" : "Semua Wilayah"}
          </button>
          {REGION_ZONES.map((z) => (
            <button
              key={z.id}
              type="button"
              aria-pressed={region === z.id}
              onClick={() => handleRegionPick(z.id)}
              className="wb-chip"
            >
              {z.name}
            </button>
          ))}
        </div>

        <div className="wb-chip-row" aria-label="Filter kategori pengalaman">
          <button
            type="button"
            aria-pressed={experience === "semua"}
            onClick={() => handleExperiencePick("semua")}
            className="wb-chip"
          >
            {isEn ? "All Experiences" : "Semua Pengalaman"}
          </button>
          {EXPERIENCE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={experience === c.id}
              onClick={() => handleExperiencePick(c.id)}
              className="wb-chip"
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div
          style={{
            marginTop: "28px",
            padding: "32px",
            borderRadius: "14px",
            background: "var(--paper-soft)",
            border: "1px solid var(--line-soft)",
            display: "grid",
            gap: "12px",
            justifyItems: "start",
          }}
        >
          <h3 style={{ fontSize: "1.35rem" }}>
            {isEn ? "No matching destinations found." : "Belum ada destinasi yang cocok dengan penyaring tersebut."}
          </h3>
          <p>
            {isEn
              ? "Try another keyword or reset the region filter."
              : "Ubah kata kunci pencarian atau tampilkan kembali seluruh wilayah di Bantul."}
          </p>
          <button
            type="button"
            className="wb-btn wb-btn--primary"
            onClick={() => {
              setQuery("");
              setRegion("semua");
              setExperience("semua");
              syncUrl("", "semua", "semua");
            }}
          >
            {isEn ? "Show All Destinations" : "Tampilkan Semua Destinasi"}
          </button>
        </div>
      ) : (
        <div className="dest-grid wb-photo-grid-3" style={{ marginTop: "28px" }}>
          {results.map((dest) => (
            <Link
              key={dest.slug}
              href={`/id/id/destination/${dest.slug}`}
              className="wb-photo-card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dest.image} alt={dest.imageAlt} width={1280} height={960} loading="lazy" />
              <div className="wb-photo-card__overlay">
                <span className="wb-photo-card__title">{dest.name}</span>
                <span className="wb-photo-card__sub">
                  {dest.regionLabel} — {dest.experienceLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
