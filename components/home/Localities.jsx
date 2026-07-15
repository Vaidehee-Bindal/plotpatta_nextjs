"use client";

import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "@/components/shared/navigation";

const cityLocalities = {
  jaipur: [
    { name: "Vaishali Nagar", color: "text-yellow-500" },
    { name: "Malviya Nagar", color: "text-blue-500" },
    { name: "Mansarovar", color: "text-green-500" },
    { name: "Jagatpura", color: "text-purple-500" },
    { name: "C-Scheme", color: "text-red-500" },
    { name: "Tonk Road", color: "text-pink-500" },
    { name: "Ajmer Road", color: "text-indigo-500" },
    { name: "Bapu Nagar", color: "text-orange-500" },
    { name: "Diggi Road", color: "text-teal-500" },
    { name: "Sirsi Road", color: "text-cyan-500" },
  ],
  kota: [
    { name: "Talwandi", color: "text-yellow-500" },
    { name: "Mahaveer Nagar", color: "text-blue-500" },
    { name: "Vigyan Nagar", color: "text-green-500" },
    { name: "Rajeev Gandhi Nagar", color: "text-purple-500" },
    { name: "Kunhari", color: "text-red-500" },
    { name: "Gumanpura", color: "text-pink-500" },
    { name: "Rangbari", color: "text-indigo-500" },
    { name: "Anantpura", color: "text-orange-500" },
  ],
  jodhpur: [
    { name: "Shastri Nagar", color: "text-yellow-500" },
    { name: "Defence Lab Road", color: "text-blue-500" },
    { name: "Ratanada", color: "text-green-500" },
    { name: "Pal Road", color: "text-purple-500" },
    { name: "Chopasni Housing Board", color: "text-red-500" },
    { name: "Civil Lines", color: "text-pink-500" },
    { name: "Jhalamand", color: "text-indigo-500" },
    { name: "Paota", color: "text-orange-500" },
    { name: "Basni", color: "text-teal-500" },
    { name: "Pratap Nagar", color: "text-cyan-500" },
  ],
  kishangarh: [
    { name: "Madanganj", color: "text-yellow-500" },
    { name: "Agrasen Nagar", color: "text-blue-500" },
    { name: "Gandhi Nagar", color: "text-green-500" },
    { name: "Mahesh Nagar", color: "text-purple-500" },
    { name: "Tilak Nagar", color: "text-red-500" },
    { name: "Prithviraj Nagar", color: "text-pink-500" },
    { name: "RIICO Industrial Area", color: "text-indigo-500" },
    { name: "Vivek Vihar Colony", color: "text-orange-500" },
    { name: "Indira Colony", color: "text-teal-500" },
    { name: "Mitra Niwas Colony", color: "text-cyan-500" },
    { name: "Sawantsar", color: "text-lime-500" },
    { name: "Bohra Colony", color: "text-amber-500" },
  ],
  ajmer: [
    { name: "Makarwali", color: "text-yellow-500" },
    { name: "Vaishali Nagar", color: "text-blue-500" },
    { name: "Chaurasia Vas", color: "text-green-500" },
    { name: "Lohagal", color: "text-purple-500" },
    { name: "Ana Sagar Lake Area", color: "text-red-500" },
    { name: "Dargah Bazaar", color: "text-pink-500" },
    { name: "Foy Sagar Road", color: "text-indigo-500" },
    { name: "Jaipur Road", color: "text-orange-500" },
    { name: "Googhra", color: "text-teal-500" },
    { name: "Nasirabad Road", color: "text-cyan-500" },
    { name: "Adarsh Nagar", color: "text-lime-500" },
    { name: "Madar", color: "text-amber-500" },
    { name: "Ramganj", color: "text-rose-500" },
    { name: "Kesarganj", color: "text-fuchsia-500" },
    { name: "Purani Mandi", color: "text-sky-500" },
  ],
  udaipur: [
    { name: "City Center", color: "text-yellow-500" },
    { name: "Dhan Mandi", color: "text-blue-500" },
    { name: "Town Hall", color: "text-green-500" },
    { name: "Surajpol", color: "text-purple-500" },
    { name: "Hathipol", color: "text-red-500" },
    { name: "Sector 3", color: "text-pink-500" },
    { name: "Sector 4", color: "text-indigo-500" },
    { name: "Sector 5", color: "text-orange-500" },
    { name: "Sector 11", color: "text-teal-500" },
    { name: "Sector 13", color: "text-cyan-500" },
    { name: "Sector 14", color: "text-lime-500" },
    { name: "Hiran Magri", color: "text-amber-500" },
    { name: "Bhuwana", color: "text-rose-500" },
    { name: "Pulan", color: "text-fuchsia-500" },
    { name: "Govardhan Vilas", color: "text-sky-500" },
    { name: "Lake Palace Road", color: "text-violet-500" },
    { name: "Fatehpura", color: "text-emerald-500" },
    { name: "Bedla", color: "text-stone-500" },
    { name: "Saheliyon Ki Bari", color: "text-zinc-500" },
  ],
  alwar: [
    { name: "200 Feet Road", color: "text-yellow-500" },
    { name: "60 Feet Road", color: "text-blue-500" },
    { name: "Kala Kua", color: "text-green-500" },
    { name: "Shivaji Park", color: "text-purple-500" },
    { name: "Malviya Nagar", color: "text-red-500" },
    { name: "Shanti Kunj", color: "text-pink-500" },
    { name: "Vijay Nagar", color: "text-indigo-500" },
    { name: "Budh Vihar", color: "text-orange-500" },
    { name: "Hasan Khan Mewat Nagar", color: "text-teal-500" },
    { name: "Vaishali Nagar", color: "text-cyan-500" },
    { name: "Apna Ghar", color: "text-lime-500" },
    { name: "Shalimar", color: "text-amber-500" },
    { name: "Talko Road", color: "text-rose-500" },
  ],
};

const ExploreLocalities = ({ selectedCity }) => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth < 768);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const localities =
    cityLocalities[selectedCity?.toLowerCase()] || cityLocalities["jaipur"];

 const handleLocalityClick = (locality) => {
  const city = selectedCity ? selectedCity.toLowerCase() : "jaipur";

  const formattedLocality = locality
    .toLowerCase()
    .replace(/\s+/g, "-");

  navigate(`/${city}/residential-plots/${formattedLocality}`);
};

  // Show only 4 localities on mobile unless "View All" is clicked
  const displayedLocalities =
    showAll || !isMobile ? localities : localities.slice(0, 4);

  return (
    <section className="container mx-auto mt-6 px-4 lg:px-[5.4rem] sm:mt-8">
      <div className="bg-gradient-to-r from-white to-gray-50 p-8 rounded-md shadow-md border">
     <h2 className="text-lg md:text-2xl font-extrabold text-gray-800 relative flex flex-wrap items-center gap-1 md:gap-2 mb-2 leading-snug">
  Explore Plots in Popular{" "}
  <span className="text-yellow-500">
    {selectedCity
      ? selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)
      : "Jaipur"}{" "}
    Localities
  </span>
</h2>

      <p className="text-gray-600 text-sm md:text-base mb-6 max-w-4xl">
  Discover premium plots in{" "}
  {selectedCity
    ? selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)
    : "Jaipur"}
  's most prestigious locations.
</p>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl">
          {displayedLocalities.map((loc, index) => (
        <div
  key={index}
  className="flex items-center border border-gray-300 rounded-lg p-3 cursor-pointer 
             hover:bg-blue-50 hover:border-blue-400 hover:shadow-lg 
             transform hover:scale-105 transition-all duration-200"
  onClick={() => handleLocalityClick(loc.name)}
>
  <FaMapMarkerAlt className={`${loc.color} w-6 h-6 transition-colors duration-200`} />
  <span className="text-gray-700 text-base font-semibold ml-2">{loc.name}</span>
</div>

          ))}
        </div>

        {/* Show "View All" button only on mobile if not expanded */}
        {!showAll && isMobile && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              View All Localities
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExploreLocalities;






