"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "@/components/shared/navigation";
import { FiSearch } from "react-icons/fi";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [selectedCity, setSelectedCity] = useState("Kota");
  const [selectedType, setSelectedType] = useState("All");
  const navigate = useNavigate();

  // Responsive Cloudinary images
  const desktopBgImage = "https://res.cloudinary.com/dz6qkksvj/image/upload/v1773910367/plotpatta-banner_2_hlsaet.png";
  

  const mobileBgImage = "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1920/v1766051656/i_u43qxi.png";


  const [bgImage, setBgImage] = useState(desktopBgImage);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        const isMobile = window.innerWidth < 640;
        const chosenImage = isMobile ? mobileBgImage : desktopBgImage;

        // Prefetch & swap image
        const img = new Image();
        img.src = chosenImage;
        img.onload = () => setBgImage(chosenImage);
      }
    };

    handleResize(); // run initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearch = () => {
    const query = new URLSearchParams();
    if (selectedCity !== "All") query.set("city", selectedCity);
    if (selectedType !== "All") query.set("type", selectedType);
    navigate(`/properties${query.toString() ? `?${query.toString()}` : ""}`);
  };

  return (
    <div
      className="relative w-full bg-center bg-no-repeat bg-cover h-[420px] max-sm:h-[300px] md:mb-24 transition-background"
      style={{ backgroundImage: `url('https://res.cloudinary.com/dz6qkksvj/image/upload/v1766051656/i_u43qxi.png')` }}
    >
      <div className="relative z-10 flex justify-center items-center h-full">
        <div className="w-[865px] max-sm:w-[90%] bg-white p-6 rounded-lg shadow-xl flex flex-col items-center mt-[26rem] max-sm:mt-[28rem] max-sm:mb-[9rem]">
          {/* Mobile */}
          <div className="flex w-full sm:hidden gap-2">
            <div className="flex flex-col flex-1 min-w-[100px]">
              <label className="text-[11px] font-medium text-gray-600 mb-1">City</label>
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Kota">Kota</SelectItem>
                  <SelectItem value="Jaipur">Jaipur</SelectItem>
                  <SelectItem value="Kishangarh">Kishangarh</SelectItem>
                  <SelectItem value="All">All</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col flex-1 min-w-[100px]">
              <label className="text-[11px] font-medium text-gray-600 mb-1">Property Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Types</SelectItem>
                  <SelectItem value="Residential">Residential</SelectItem>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                  <SelectItem value="Industrial">Industrial</SelectItem>
                  <SelectItem value="Farmhouse">Farmhouse</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#1F4B43] text-[#FFD700] hover:bg-[#173830] transition"
                aria-label="Search"
              >
                <FiSearch className="text-lg" />
              </button>
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden sm:flex items-end gap-4 w-full">
            <div className="flex flex-col flex-1">
              <label className="text-sm font-semibold text-gray-700 mb-1">City</label>
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Select City" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Kota">Kota</SelectItem>
                  <SelectItem value="Jaipur">Jaipur</SelectItem>
                  <SelectItem value="Kishangarh">Kishangarh</SelectItem>
                  <SelectItem value="All">All</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col flex-1">
              <label className="text-sm font-semibold text-gray-700 mb-1">Property Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Types</SelectItem>
                  <SelectItem value="Residential">Residential</SelectItem>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                  <SelectItem value="Industrial">Industrial</SelectItem>
                  <SelectItem value="Farmhouse">Farmhouse</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex w-full sm:w-auto">
              <Button
                onClick={handleSearch}
                className="w-full bg-gradient-to-r from-green-700 to-emerald-600 hover:bg-[#173830] gap-2"
              >
                <FiSearch className="text-lg" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;





