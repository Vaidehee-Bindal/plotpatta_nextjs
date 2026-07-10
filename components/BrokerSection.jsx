"use client";

import { useEffect, useRef } from "react";

const cityCoordinates = {
  kota: { lat: 25.2138, lng: 75.8648 },
  jaipur: { lat: 26.9124, lng: 75.7873 },
};

const AutocompleteInput = ({ onSelect, placeholder, defaultValue, city }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!window.google || !window.google.maps || !window.google.maps.places || !city) return;

    const cityCenter = cityCoordinates[city.toLowerCase()];
    if (!cityCenter) return;

    const circle = new window.google.maps.Circle({
      center: cityCenter,
      radius: 30000,
    });

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
      types: ['geocode'], // ← changed from ['(regions)']
      componentRestrictions: { country: "in" },
      bounds: circle.getBounds(),
      strictBounds: true,
    });

    
autocomplete.addListener("place_changed", () => {
  const place = autocomplete.getPlace();
  if (!place || !place.address_components) return;

  const parts = place.address_components
    .filter(comp => {
      // 🚫 remove postal code
      if (comp.types.includes("postal_code")) return false;

      // 🚫 remove Jaipur Division (districts)
      if (comp.types.includes("administrative_area_level_2")) return false;
      if (comp.types.includes("country")) return false;

      // 🚫 remove state (Rajasthan etc.)
      if (comp.types.includes("administrative_area_level_1")) return false;

      return true;
    })
    .map(comp => comp.long_name);

  // 🚫 remove duplicates while keeping order
  const uniqueParts = [...new Set(parts)];

  const displayAddress = uniqueParts.join(", ");

  // ✅ send + show
  onSelect(displayAddress);
  inputRef.current.value = displayAddress;
});




    return () => {
      window.google.maps.event.clearInstanceListeners(autocomplete);
    };
  }, [city]);

  return (
    <input
      ref={inputRef}
      type="text"
      defaultValue={defaultValue}
      placeholder={placeholder}
      className="border p-2 rounded w-full"
    />
  );
};

export default AutocompleteInput;





