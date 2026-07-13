"use client";

import { useEffect } from "react";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { getHotDeals } from "@/services/property";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import HotDealCard from "./ui/HotDealCard";
import { Flame } from "lucide-react";

function dailyShuffle(arr) {
  const dateSeed = new Date().toISOString().slice(0, 10);
  const seed = [...dateSeed].reduce((acc, char) => acc + char.charCodeAt(0), 0);

  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = seed % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const HotDealSection = ({ selectedCity }) => {

 
  const {
    loading: loadingDeals,
    data: deals = [],
    fn: fnDeals,
  } = useFetch(getHotDeals, {});

useEffect(() => {
  fnDeals();
}, []);

  const filteredDeals = deals.filter((deal) => {
    if (!selectedCity) return true;
    return (
      deal.city &&
      deal.city.toLowerCase() === selectedCity.toLowerCase()
    );
  });

  const featuredDeals = dailyShuffle(filteredDeals);

  return (
    <div className="m-auto mt-14 sm:mt-16 pt-2">
      <div className="container mx-auto px-3 lg:px-20 md:px-36">
        <div className="flex justify-between items-center px-2">
          <div className="mb-2 sm:mb-2 flex flex-col items-start text-start w-full">
            <h2 className="text-xl md:text-2xl font-extrabold text-red-600 relative inline-flex items-center gap-2">
              Hot Deals <Flame className="text-red-500 w-7 h-7 animate-pulse" />
              <span className="absolute -bottom-1 left-0 w-12 h-1 bg-red-500 rounded-full"></span>
            </h2>
            <p className="mt-3 text-gray-600 text-sm md:text-base mb-5 sm:mb-0">
              {selectedCity
                ? `Limited-time property deals in ${selectedCity}!`
                : "Grab the hottest real estate deals before they're gone!"}
            </p>
          </div>
        </div>

        {/* Consistent height wrapper for loader / carousel / empty states */}
        <div className="relative w-full min-h-[380px] md:min-h-[480px] flex items-center justify-center">
          {loadingDeals ? (
            <BarLoader className="mt-4" width="100%" color="#36d7b7" />
          ) : featuredDeals.length > 0 ? (
            <Carousel
              opts={{
                align: "start",
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-1 w-full">
                {featuredDeals.map((job) => (
                  <CarouselItem
                    key={job.id}
                    className="px-2 basis-[85%] sm:basis-1/2 lg:basis-[33.6%] flex-shrink-0"
                  >
                    <HotDealCard job={job} savedInit={job?.saved?.length > 0} />
                  </CarouselItem>
                ))}
              </CarouselContent>

               <div className="hidden md:flex absolute -top-14 right-16 gap-2 z-10">
              <CarouselPrevious className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
                <FaChevronLeft />
              </CarouselPrevious>
              <CarouselNext className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
                <FaChevronRight />
              </CarouselNext>
            </div>
            </Carousel>
          ) : (
            <div className="text-center text-gray-500 text-lg mt-4">
              No Properties Found 😢
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotDealSection;





