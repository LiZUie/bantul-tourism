import { describe, expect, it } from "vitest";
import { DESTINATIONS, filterDestinations, getDestinationBySlug, REGION_ZONES } from "../bantul-data";

describe("Bantul Travel Portal Domain", () => {
  it("contains all four Bantul regions and eight linked destinations", () => {
    expect(REGION_ZONES).toHaveLength(4);
    expect(DESTINATIONS).toHaveLength(8);
    for (const dest of DESTINATIONS) {
      expect(getDestinationBySlug(dest.slug)?.name).toBe(dest.name);
      expect(dest.image.startsWith("/images/bantul/")).toBe(true);
      expect(dest.lat).toBeLessThan(-7.7);
      expect(dest.lng).toBeGreaterThan(110.1);
    }
  });

  it("filters destinations by region, experience, and search query accurately", () => {
    const pesisir = filterDestinations({ region: "pesisir" });
    expect(pesisir.every((d) => d.regionId === "pesisir")).toBe(true);
    expect(pesisir.length).toBeGreaterThanOrEqual(3);

    const kriya = filterDestinations({ experience: "budaya" });
    expect(kriya.some((d) => d.slug === "desa-wisata-kasongan")).toBe(true);

    const search = filterDestinations({ query: "klathak" });
    expect(search).toHaveLength(1);
    expect(search[0]?.slug).toBe("sate-klathak-jejeran");
  });
});
