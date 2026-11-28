"use client";

import type LType from "leaflet";
import React, { useEffect, useRef, useState } from "react";
import { DESTINATIONS, REGION_ZONES, type Destination } from "@/lib/bantul-data";

interface BantulLeafletMapProps {
  filteredDestinations: Destination[];
  selectedRegion: string;
  onSelectRegion: (regionId: string) => void;
}

type MapMode = "street" | "satellite" | "google";

type LeafletInternalMap = LType.Map & {
  _mapPane?: HTMLElement;
};

type LeafletContainerEl = HTMLDivElement & {
  _leaflet_id?: number;
};

const TILE_SOURCES = {
  street: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri &mdash; OpenStreetMap contributors",
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Imagery &copy; Esri, Maxar &mdash; Bantul",
  },
} as const;

function isMapAlive(map: LType.Map | null): map is LeafletInternalMap {
  if (!map) return false;
  const internal = map as LeafletInternalMap;
  const container = map.getContainer?.();
  return Boolean(internal._mapPane && container?.isConnected && container.offsetParent !== null);
}

function renderMarkersAndFocus(
  map: LType.Map,
  L: typeof LType,
  group: LType.LayerGroup,
  destinations: Destination[],
  regionId: string,
  onFocus: (dest: Destination) => void,
  animate: boolean,
) {
  if (!isMapAlive(map)) return;
  group.clearLayers();

  destinations.forEach((dest) => {
    const icon = L.divIcon({
      className: "wb-leaflet-pin-wrap",
      html: `<div class="wb-leaflet-pin" title="${dest.name}"><span>${dest.name}</span></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    const marker = L.marker([dest.lat, dest.lng], { icon }).addTo(group);
    marker.on("click", () => {
      if (!isMapAlive(map)) return;
      onFocus(dest);
      map.stop();
      map.flyTo([dest.lat, dest.lng], 14, { duration: 0.6 });
    });
    marker.bindPopup(
      `<div style="font-family:sans-serif;min-width:190px">
        <strong style="color:#081C4D;font-size:14px">${dest.name}</strong><br/>
        <span style="color:#5C6578;font-size:12px">${dest.district}</span><br/>
        <a href="/id/id/destination/${dest.slug}" style="display:inline-block;margin-top:8px;padding:4px 10px;background:#081C4D;color:#fff;border-radius:999px;font-size:12px;text-decoration:none;font-weight:600">Buka Detail</a>
      </div>`,
    );
  });

  if (!isMapAlive(map)) return;
  map.stop();

  const activeZone = REGION_ZONES.find((z) => z.id === regionId);
  if (activeZone) {
    if (animate) {
      map.flyTo([activeZone.lat, activeZone.lng], activeZone.zoom, { duration: 0.6 });
    } else {
      map.setView([activeZone.lat, activeZone.lng], activeZone.zoom, { animate: false });
    }
  } else if (destinations.length === 1) {
    const single = destinations[0];
    if (animate) {
      map.flyTo([single.lat, single.lng], 13, { duration: 0.6 });
    } else {
      map.setView([single.lat, single.lng], 13, { animate: false });
    }
  } else if (destinations.length > 1) {
    const bounds = L.latLngBounds(destinations.map((d) => [d.lat, d.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [46, 54], maxZoom: 12, animate });
  } else {
    map.setView([-7.925, 110.35], 11, { animate: false });
  }
}

export function BantulLeafletMap({
  filteredDestinations,
  selectedRegion,
  onSelectRegion,
}: BantulLeafletMapProps) {
  const mapElRef = useRef<LeafletContainerEl | null>(null);
  const mapRef = useRef<LType.Map | null>(null);
  const layerGroupRef = useRef<LType.LayerGroup | null>(null);
  const tileLayerRef = useRef<LType.TileLayer | null>(null);
  const leafletRef = useRef<typeof LType | null>(null);
  const latestStateRef = useRef({ filteredDestinations, selectedRegion });
  const rafIdRef = useRef<number | null>(null);

  const [mapStyle, setMapStyle] = useState<MapMode>("street");
  const [focusedDest, setFocusedDest] = useState<Destination | null>(
    filteredDestinations[0] ?? DESTINATIONS[0],
  );

  useEffect(() => {
    let active = true;
    async function initMap() {
      const L = (await import("leaflet")).default;
      const el = mapElRef.current;
      if (!active || !el || mapRef.current) return;
      if (el._leaflet_id) {
        delete el._leaflet_id;
        el.innerHTML = "";
      }
      leafletRef.current = L;

      const map = L.map(el, {
        center: [-7.925, 110.35],
        zoom: 11,
        scrollWheelZoom: false,
        zoomAnimation: false,
      });

      const streetLayer = L.tileLayer(TILE_SOURCES.street.url, {
        attribution: TILE_SOURCES.street.attribution,
        maxZoom: 18,
      });
      streetLayer.addTo(map);
      tileLayerRef.current = streetLayer;

      const markersLayer = L.layerGroup().addTo(map);
      layerGroupRef.current = markersLayer;
      mapRef.current = map;

      const latest = latestStateRef.current;
      renderMarkersAndFocus(
        map,
        L,
        markersLayer,
        latest.filteredDestinations,
        latest.selectedRegion,
        setFocusedDest,
        false,
      );

      rafIdRef.current = requestAnimationFrame(() => {
        if (active && isMapAlive(mapRef.current)) {
          mapRef.current.invalidateSize({ animate: false });
        }
      });
    }
    void initMap();
    return () => {
      active = false;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      const map = mapRef.current;
      if (map) {
        map.stop();
        map.remove();
        mapRef.current = null;
      }
      layerGroupRef.current = null;
      tileLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L || mapStyle === "google" || !isMapAlive(map)) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const source = TILE_SOURCES[mapStyle];
    const layer = L.tileLayer(source.url, { attribution: source.attribution, maxZoom: 18 });
    layer.addTo(map);
    tileLayerRef.current = layer;

    if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    rafIdRef.current = requestAnimationFrame(() => {
      if (isMapAlive(mapRef.current)) {
        mapRef.current.invalidateSize({ animate: false });
      }
    });
  }, [mapStyle]);

  useEffect(() => {
    latestStateRef.current = { filteredDestinations, selectedRegion };
    const map = mapRef.current;
    const L = leafletRef.current;
    const group = layerGroupRef.current;
    if (!map || !L || !group) return;

    renderMarkersAndFocus(
      map,
      L,
      group,
      filteredDestinations,
      selectedRegion,
      setFocusedDest,
      true,
    );
  }, [filteredDestinations, selectedRegion]);

  const activeMapDest =
    filteredDestinations.length === 1
      ? filteredDestinations[0]
      : focusedDest && filteredDestinations.some((d) => d.slug === focusedDest.slug)
        ? focusedDest
        : filteredDestinations[0] ?? DESTINATIONS[0];

  return (
    <div className="wb-map-panel">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          marginBottom: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            type="button"
            aria-pressed={mapStyle === "street"}
            onClick={() => setMapStyle("street")}
            className="wb-chip"
            style={{ minHeight: "34px", paddingInline: "12px", fontSize: "0.8rem" }}
          >
            Peta Jalan
          </button>
          <button
            type="button"
            aria-pressed={mapStyle === "satellite"}
            onClick={() => setMapStyle("satellite")}
            className="wb-chip"
            style={{ minHeight: "34px", paddingInline: "12px", fontSize: "0.8rem" }}
          >
            Satelit
          </button>
          <button
            type="button"
            aria-pressed={mapStyle === "google"}
            onClick={() => setMapStyle("google")}
            className="wb-chip"
            style={{ minHeight: "34px", paddingInline: "12px", fontSize: "0.8rem" }}
          >
            Google Maps
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectRegion("semua");
              if (mapStyle === "google") setMapStyle("street");
              if (isMapAlive(mapRef.current)) {
                mapRef.current.stop();
                mapRef.current.flyTo([-7.925, 110.35], 11, { duration: 0.6 });
              }
            }}
            className="wb-chip"
            style={{ minHeight: "34px", paddingInline: "12px", fontSize: "0.8rem" }}
          >
            Reset Zoom
          </button>
        </div>

        {activeMapDest ? (
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${activeMapDest.lat},${activeMapDest.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--navy-900)", textDecoration: "underline" }}
          >
            Buka {activeMapDest.name} di Google Maps
          </a>
        ) : null}
      </div>

      <div
        ref={mapElRef}
        aria-label="Peta interaktif Kabupaten Bantul"
        style={{
          display: mapStyle === "google" ? "none" : "block",
          width: "100%",
          height: "360px",
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid var(--line-soft)",
          background: "#E6ECF5",
        }}
      />

      {mapStyle === "google" && activeMapDest ? (
        <iframe
          title={`Google Maps ${activeMapDest.name}`}
          src={`https://maps.google.com/maps?q=${activeMapDest.lat},${activeMapDest.lng}&z=13&hl=id&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{
            width: "100%",
            height: "360px",
            borderRadius: "12px",
            border: "1px solid var(--line-soft)",
            display: "block",
          }}
        />
      ) : null}
    </div>
  );
}
