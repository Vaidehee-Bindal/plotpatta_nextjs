"use client";

import { useEffect } from "react";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { getBigchunks } from "@/services/property";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { Flame, PieChart } from "lucide-react";
import BigChunkCard from "@/components/property/big-chunk-card";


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

const BigChunksSection = ({ selectedCity }) => {
  
  const {
    loading: loadingDeals,
    data: deals = [],
    fn: fnDeals,
  } = useFetch(getBigchunks, {});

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
    <div className="mt-6 mb-10 mx-auto pt-6">
      <div className="container mx-auto px-3 lg:px-20 md:px-20">
        <div className="flex justify-between items-center px-2">
      <div className="mb-2 sm:mb-2 flex flex-col items-start text-start w-full">
  <h2 className="text-xl md:text-2xl mb-2 font-extrabold text-green-700 relative inline-flex items-center gap-2">
    Big Chunks 
    {/* Changed icon to PieChart for "chunks" theme */}
    <PieChart className="text-green-700 w-7 h-7 animate-bounce" />
    <span className="absolute -bottom-3 left-0 w-12  h-1 bg-green-700 rounded-full"></span>
  </h2>
  <p className="mt-3 text-gray-700 text-sm md:text-base mb-5 sm:mb-0">
    {selectedCity
      ? `Big chunks of property now available in ${selectedCity}!`
      : "Unlock big chunks of real estate at unbeatable prices!"}
  </p>
</div>

        </div>

        {/* Consistent height wrapper for loader / carousel / empty states */}
        <div className="relative w-full min-h-[380px] md:min-h-[480px] flex items-center justify-center mt-3 sm:mt-1">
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
                    <BigChunkCard job={job} savedInit={job?.saved?.length > 0} />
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

export default BigChunksSection;







