"use client";

import { useState, useCallback, useMemo } from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "380px"
};

const libraries = ["places"];

const categories = [
  { type: "hospital", label: "Hospitals", icon: "🏥" },
  { type: "school", label: "Schools", icon: "🏫" },
  { type: "bus_station", label: "Bus Stops", icon: "🚌" },
  { type: "train_station", label: "Railway", icon: "🚆" },
  { type: "supermarket", label: "Markets", icon: "🛒" },
  { type: "restaurant", label: "Restaurants", icon: "🍽" }
];

function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return (R * c).toFixed(1);
}

export default function PropertyMap({ lat, lng }) {

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_API_KEY,
    libraries
  });

  const [places, setPlaces] = useState({});
  const [activeCategory, setActiveCategory] = useState("hospital");

  const center = useMemo(() => ({
    lat: lat ? Number(lat) : 26.9124,
    lng: lng ? Number(lng) : 75.7873
  }), [lat, lng]);

  const onLoad = useCallback((map) => {

    const service = new window.google.maps.places.PlacesService(map);

    categories.forEach((cat) => {

      service.nearbySearch(
        {
          location: center,
          radius: 4000,
          type: cat.type
        },
        (results, status) => {

          if (
            status === window.google.maps.places.PlacesServiceStatus.OK &&
            results
          ) {

            const processed = results
              .map((place) => {

                const lat2 = place.geometry.location.lat();
                const lng2 = place.geometry.location.lng();

                return {
                  name: place.name,
                  address: place.vicinity,
                  distance: getDistance(center.lat, center.lng, lat2, lng2)
                };

              })
              .sort((a, b) => a.distance - b.distance)
              .slice(0, 5);

            setPlaces(prev => ({
              ...prev,
              [cat.type]: processed
            }));

          }

        }
      );

    });

  }, [center]);

  if (!isLoaded) {
    return (
      <div className="h-[380px] flex items-center justify-center">
        Loading Map...
      </div>
    );
  }

  return (

    <div className="border rounded-xl overflow-hidden bg-white shadow-sm">

      {/* Category Top Bar */}
      <div className="flex gap-6 overflow-x-auto px-4 py-3 border-b bg-gray-50">

        {categories.map((cat) => (

          <button
            key={cat.type}
            onClick={() => setActiveCategory(cat.type)}
            className={`flex items-center gap-2 pb-1 whitespace-nowrap text-sm font-medium transition
              ${
                activeCategory === cat.type
                  ? "border-b-2 border-[#1F4B43] text-[#1F4B43]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
          >
            {cat.icon} {cat.label}

            <span className="bg-gray-200 text-xs px-2 rounded">
              {places[cat.type]?.length || 0}
            </span>

          </button>

        ))}

      </div>

      {/* Map */}
      <div className="w-full">

        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={14}
          onLoad={onLoad}
        >

          <Marker
            position={center}
            title="Property Location"
            icon="https://maps.google.com/mapfiles/kml/shapes/homegardenbusiness.png"
          />

        </GoogleMap>

      </div>

      {/* Results */}
      <div className="p-4">

        {places[activeCategory]?.length ? (

          <ul className="space-y-3">

            {places[activeCategory].map((p, i) => (

              <li
                key={i}
                className="flex justify-between items-start border rounded-lg p-3 hover:bg-gray-50 transition"
              >

                <div>
                  <p className="font-semibold text-gray-800">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.address}</p>
                </div>

                <span className="text-[#1F4B43] font-semibold text-sm">
                  {p.distance} km
                </span>

              </li>

            ))}

          </ul>

        ) : (

          <p className="text-gray-400 text-sm">
            No nearby places found
          </p>

        )}

      </div>

    </div>

  );
}




