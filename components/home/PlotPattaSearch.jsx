"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { searchProperties } from "@/services/property";
import useFetch from "@/hooks/use-fetch";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "@/components/shared/navigation";
import localities from "@/data/localities.json";
import PropTypes from "prop-types";

/* Build locality index */
const localityIndex = new Map();
localities.forEach((item) => {
  localityIndex.set(item.locality.toLowerCase(), item);
});

export default function SearchBar({ selectedCity }) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedLocality, setSelectedLocality] = useState(null);

  const wrapperRef = useRef(null);

  const {
    loading,
    data: results = [],
    fn: fnSearch,
  } = useFetch(searchProperties);

  /* Debounced search */

  useEffect(() => {
    const text = query.trim();

    if (text.length < 2) {
      setShowDropdown(false);
      return;
    }

    const delay = setTimeout(() => {
      fnSearch(text, selectedCity);
      setShowDropdown(true);
    }, 400);

    return () => clearTimeout(delay);
  }, [query, selectedCity]);

  /* Close dropdown on outside click */

  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
  //       setShowDropdown(false);
  //     }
  //   };

  //   document.addEventListener("mousedown", handleClickOutside);

  //   return () =>
  //     document.removeEventListener("mousedown", handleClickOutside);
  // }, []);

  /* Filter localities */

  const filteredLocalities = useMemo(() => {
    if (query.length < 2) return [];

    const text = query.toLowerCase();

    return [...localityIndex.values()]
      .filter((item) => {
        const matchesSearch =
          item.locality.toLowerCase().includes(text) ||
          item.city.toLowerCase().includes(text);

        const matchesCity =
          !selectedCity ||
          selectedCity === "All" ||
          item.city.toLowerCase() === selectedCity.toLowerCase();

        return matchesSearch && matchesCity;
      })
      .slice(0, 5);
  }, [query, selectedCity]);

  /* Search button action */

  const handleSearch = () => {
    if (selectedLocality) {
      navigate(
        `/properties?city=${selectedLocality.city}&locality=${selectedLocality.locality}`
      );
    } else {
      navigate(`/properties?q=${query}`);
    }

    setShowDropdown(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl">

      {/* Search Input */}

      <div className="flex w-full">

        <div className="relative flex-grow">

          <FiSearch className="absolute left-3 top-3 text-gray-400 text-lg" />

          <input
            type="text"
            placeholder={
              selectedCity
                ? `Search projects in ${selectedCity}`
                : "Search locality or project name"
            }
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedLocality(null);
            }}
            className="w-full border border-gray-300 rounded-l-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>

        <button
          onClick={handleSearch}
          className="bg-emerald-600 text-white px-6 rounded-r-lg hover:bg-emerald-700 transition font-medium"
        >
          Search
        </button>

      </div>

      {/* Dropdown */}

      {showDropdown && (
       <div className="absolute left-0 top-full z-[9999] mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl max-h-80 overflow-y-auto">

          {loading && (
            <div className="px-4 py-3 text-gray-400">Searching...</div>
          )}

          {/* Localities */}

          {filteredLocalities.length > 0 && (
            <>
              <div className="px-4 py-2 text-xs font-bold text-gray-500 uppercase bg-gray-50 sticky top-0">
                Localities
              </div>

              {filteredLocalities.map((loc, index) => (
                <div
                  key={index}
               onMouseDown={(e) => {
  e.preventDefault();
  e.stopPropagation();

  setQuery(loc.locality);
  setSelectedLocality(loc);
  setShowDropdown(false);
}}
                  className="px-4 py-3 cursor-pointer hover:bg-emerald-50 flex justify-between items-center"
                >
                  <span>📍 {loc.locality}</span>
                  <span className="text-gray-400 text-sm">{loc.city}</span>
                </div>
              ))}
            </>
          )}

          {/* Projects */}

          {results.length > 0 && (
            <>
              <div className="px-4 py-2 text-xs font-bold text-gray-500 uppercase border-t bg-gray-50 sticky top-0">
                Projects
              </div>

              {results.map((item) => (
                <div
                  key={item.id}
             onMouseDown={(e) => {
  e.preventDefault();
  e.stopPropagation();

  navigate(`/properties/${item.id}`);
  setShowDropdown(false);
}}
                  className="px-4 py-3 cursor-pointer hover:bg-emerald-50"
                >
                  <div className="font-semibold text-gray-800">
                    🏗 {item.title}
                  </div>

                  <div className="text-sm text-gray-500">
                    📍 {item.locality}, {item.city}
                  </div>
                </div>
              ))}
            </>
          )}

          {!loading &&
            results.length === 0 &&
            filteredLocalities.length === 0 && (
              <div className="px-4 py-3 text-gray-400">
                No results found
              </div>
            )}

        </div>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  selectedCity: PropTypes.string,
};





