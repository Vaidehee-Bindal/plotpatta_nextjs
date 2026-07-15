"use client";

import { useParams, useLocation, useNavigate } from "@/components/shared/navigation";
import { useEffect, useState } from "react";
import Property_listingPage from "@/features/property/property-listing-page";
import ErrorPage from "@/features/common/error-page";

// ✅ Valid configs
const validCities = ["jaipur", "kota", "ajmer", "jodhpur", "udaipur", "kishangarh"];

// ✅ STRICT TYPES
const validTypes = [
  "residential-plots",
  "commercial-plots",
  "industrial-plots",
  "farmhouse-plots",
];



// ✅ Filters
const validPostedBy = ["agent", "owner", "builder", "all"];
const validAuthority = ["kda", "jda", "riico", "all"];
const validIsGated = ["true", "false"];
const validOpenSides = ["1", "2", "3", "4"];

// ✅ Slug generator
const createSlug = (text) =>
  text
    ?.toLowerCase()
    .trim()
    .replace(/,/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

const JobListingWrapper = () => {
  const { city, type, locality } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [localities, setLocalities] = useState(null);

  const queryParams = new URLSearchParams(location.search);

  // 🔥 Query params
  const postedBy = queryParams.get("postedBy");
  const authority = queryParams.get("authority");
  const isGated = queryParams.get("isGated");
  const openSides = queryParams.get("openSides");
  const priceMax = queryParams.get("priceMax");
  const areaMin = queryParams.get("areaMin");
  const areaMax = queryParams.get("areaMax");

  // ✅ Normalize
  const citySlug = createSlug(city);
  const typeSlug = createSlug(type);
  const localitySlug = createSlug(locality);

  // ✅ Smart type matching (calculation only, no return here)
  const matchedType = validTypes.find((valid) =>
    typeSlug?.startsWith(valid)
  );

  // ✅ HOOK 1: Fetch localities
  useEffect(() => {
    const fetchLocalities = async () => {
      try {
        const res = await fetch("/api/localities");
        const data = await res.json();
        setLocalities(data);
      } catch {
        setLocalities([]);
      }
    };

    fetchLocalities();
  }, []);

  // ✅ HOOK 2: Smart redirect (ALWAYS runs)
  useEffect(() => {
    if (type && matchedType && type !== matchedType) {
      navigate(`/${citySlug}/${matchedType}`, { replace: true });
    }
  }, [type, matchedType, citySlug, navigate]);

  // ⛔ AFTER THIS → ONLY CONDITIONS (NO HOOKS BELOW)

  // ⏳ Loading
  if (localities === null) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  // ❌ City validation
  if (!validCities.includes(citySlug)) {
    return <ErrorPage />;
  }

  // ❌ Reject dirty city (Jaipur)
  if (city && city !== citySlug) {
    return <ErrorPage />;
  }

  // ❌ Invalid type
  if (type && !matchedType) {
    return <ErrorPage />;
  }

  // ✅ Extract base type
  const normalizedType = matchedType?.replace("-plots", "");

  // ✅ Locality validation
  if (locality) {
    if (/[^a-zA-Z0-9-\s]/.test(locality)) {
      return <ErrorPage />;
    }

    const cityLocalities = localities
      .filter((loc) => createSlug(loc.city) === citySlug)
      .map((loc) => createSlug(loc.locality));

    if (!cityLocalities.includes(localitySlug)) {
      return <ErrorPage />;
    }
  }

  // ✅ Filters validation
  const postedBySlug = postedBy?.toLowerCase().trim();
  const authoritySlug = authority?.toLowerCase().trim();
  const isGatedSlug = isGated?.toLowerCase().trim();

  if (postedBy && !validPostedBy.includes(postedBySlug)) {
    return <ErrorPage />;
  }

  if (authority && !validAuthority.includes(authoritySlug)) {
    return <ErrorPage />;
  }

  if (isGated && !validIsGated.includes(isGatedSlug)) {
    return <ErrorPage />;
  }

  if (openSides) {
    const values = openSides.split(",");
    const isValid = values.every((v) =>
      validOpenSides.includes(v.trim())
    );
    if (!isValid) return <ErrorPage />;
  }

  if (priceMax && !/^[0-9]+$/.test(priceMax)) {
    return <ErrorPage />;
  }

  if (areaMin || areaMax) {
    const min = Number(areaMin);
    const max = Number(areaMax);

    if (
      (areaMin && !/^[0-9]+$/.test(areaMin)) ||
      (areaMax && !/^[0-9]+$/.test(areaMax))
    ) {
      return <ErrorPage />;
    }

    if (min <= 0 || max <= 0 || min > max) {
      return <ErrorPage />;
    }

    if (min < 100 || max > 100000) {
      return <ErrorPage />;
    }
  }

  // ✅ Final render
  return (
    <Property_listingPage
      city={citySlug}
      type={normalizedType}
      locality={localitySlug}
    />
  );
};

export default JobListingWrapper;







