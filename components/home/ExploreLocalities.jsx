"use client";

import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "@/components/shared/navigation";
import { useSession } from "@/components/shared/clerk";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import { getRangeProperties } from "@/services/property";

const ExploreLocalities = ({ 
  city, 
  localities, 
  tagline = "Discover premium plots in this city's most prestigious locations.",
  viewAllLink
}) => {
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { session } = useSession();
  const [localitiesWithCount, setLocalitiesWithCount] = useState(
    localities.map(loc => ({ ...loc, propertyCount: 0 }))
  );

  // Fetch property counts for all localities
  useEffect(() => {
    const fetchCounts = async () => {
      let token = null;
      if (session) {
        token = await session.getToken({ template: "supabase" });
      }

      const updatedLocalities = await Promise.all(
        localities.map(async (loc) => {
          // Use getRangeProperties exactly like jobListing.jsx does
          const result = await getRangeProperties(token, {
            city: city.toLowerCase(),
            locality: loc.name.toLowerCase()
          });
          
          let count = result?.count || 0;
          
          // Adjust for Ajmer Road discrepancy (can be made configurable later if needed)
          if (city === "Jaipur" && loc.name === "Ajmer Road") {
            count = Math.max(0, count - 2);
          }
          
          return { ...loc, propertyCount: count };
        })
      );

      setLocalitiesWithCount(updatedLocalities);
    };

    fetchCounts();
  }, [session, city, localities]);

  const handleLocalityClick = (locality) => {
    const formattedLocality = locality.toLowerCase().replace(/\s+/g, "-");
    navigate(`/${city.toLowerCase()}/residential-plots/${formattedLocality}`);
  };

  const scrollLeft = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.firstChild?.offsetWidth || 300;
      const gap = 24;
      carouselRef.current.scrollBy({ left: -(cardWidth + gap), behavior: "smooth" });
      setCurrentIndex(prev => Math.max(0, prev - 1));
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.firstChild?.offsetWidth || 300;
      const gap = 24;
      carouselRef.current.scrollBy({ left: cardWidth + gap, behavior: "smooth" });
      setCurrentIndex(prev => Math.min(localities.length - 1, prev + 1));
    }
  };

  return (
    <section className="container mx-auto px-4 lg:px-[5.4rem] py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-3">
            <FaMapMarkerAlt className="text-green-600" />
            Explore {city}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Explore Popular <span className="text-green-600">{city} Localities</span>
          </h2>
          <p className="text-gray-600 mt-2">
            {tagline}
          </p>
        </div>

        {viewAllLink && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(viewAllLink)}
              className="hidden md:flex items-center gap-2 border border-green-600 text-green-700 px-6 py-3 rounded-xl hover:bg-green-50 transition-all duration-200"
            >
              View all localities
              <FaArrowRight />
            </button>
          </div>
        )}
      </div>

      <div className="relative">
        {/* Navigation Buttons */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all duration-200"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all duration-200"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Carousel - touch-scrollable on mobile */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide touch-pan-x"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
        >
          {localitiesWithCount.map((locality, index) => (
            <div
              key={index}
              onClick={() => handleLocalityClick(locality.name)}
              className="min-w-[280px] md:min-w-[300px] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={locality.image || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800"}
                  alt={locality.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800";
                  }}
                />
                <div className="absolute top-4 left-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${locality.tagColor}`}>
                    {locality.tag}
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm">
                  <FaMapMarkerAlt className="text-yellow-500" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {locality.name}
                </h3>
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                  <FaMapMarkerAlt className="text-green-600" />
                  <span>{locality.propertyCount} Properties</span>
                </div>
                <button className="w-full bg-green-50 text-green-700 font-medium py-2.5 rounded-xl hover:bg-green-100 transition-all duration-200">
                  View Properties
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreLocalities;






