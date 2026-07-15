import localities from "@/data/localities.json";

export const PROPERTY_TYPES = [
  "residential-plots",
  "commercial-plots",
  "industrial-plots",
  "farmhouse-plots",
];

export const slugifyRoutePart = (value = "") =>
  value
    .toString()
    .toLowerCase()
    .trim()
    .replace(/,/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

export function getStaticCities() {
  return Array.from(new Set(localities.map((item) => slugifyRoutePart(item.city))))
    .filter(Boolean)
    .map((city) => ({ city }));
}

export function getStaticCityTypes() {
  return getStaticCities().flatMap(({ city }) =>
    PROPERTY_TYPES.map((type) => ({ city, type }))
  );
}

export function getStaticCityTypeLocalities() {
  return localities.flatMap((item) => {
    const city = slugifyRoutePart(item.city);
    const locality = slugifyRoutePart(item.locality);
    if (!city || !locality) return [];
    return PROPERTY_TYPES.map((type) => ({ city, type, locality }));
  });
}
