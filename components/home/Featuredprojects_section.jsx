"use client";

import { useEffect } from "react";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { getCityFeaturedProjects } from "@/services/property";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Featured_Card from "@/components/home/Featured_card";

function dailyShuffle(arr) {
  if (!Array.isArray(arr)) return [];
  const dateSeed = new Date().toISOString().slice(0, 10);
  const seed = [...dateSeed].reduce((acc, char) => acc + char.charCodeAt(0), 0);

  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = seed % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const Featured_ProjectSection = ({ selectedCity }) => {


  const {
    loading: loadingProjects,
    data: CityFeaturedProjects = [],
    fn: fnCityFeaturedProjects,
  } = useFetch(getCityFeaturedProjects, {});

  useEffect(() => {
  fnCityFeaturedProjects({
        city: selectedCity,
        limit: 100,
      });
}, [selectedCity]);

const filteredProjects = (CityFeaturedProjects || []).filter((project) => {
  if (!project.city || !selectedCity) return true;
  return project.city.toLowerCase() === selectedCity.toLowerCase();
});


  const shuffledProjects = dailyShuffle(filteredProjects);

  return (
    <div className="container mx-auto px-3 mt-8 sm:mt-12 lg:px-20 md:px-28  bg-gray-50 relative">
      <div className="flex justify-between items-center px-2 mb-4">
  <div className="mb-2 flex flex-col items-start text-start w-full">
    <div className="relative">
      <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 pb-1">
         Featured Projects
      </h2>
      <span className="absolute left-0 -bottom-1 mt-2 w-12 h-1 bg-gray-800 rounded-full"></span>
    </div>
    <p className="mt-3 text-gray-600 text-sm md:text-base">
      {selectedCity
              ? ` Must-see projects in ${selectedCity}`
              : " Must-see projects in town"}
    </p>
  </div>
</div>

      {/* Min-height wrapper to prevent layout shift */}
      <div className="relative w-full min-h-[400px] md:min-h-[500px] flex items-center justify-center ">
        {loadingProjects ? (
          <BarLoader className="mt-4" width="100%" color="#36d7b7" />
        ) : shuffledProjects.length > 0 ? (
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-1 w-full">
              {shuffledProjects.map((job) => (
                <CarouselItem
                  key={job.id}
                  className="px-2 pb-2 basis-[85%] sm:basis-[85%] md:basis-[85%] lg:basis-1/2 flex-shrink-0"
                >
                  <Featured_Card job={job} savedInit={job?.saved?.length > 0} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation buttons */}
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
  );
};

export default Featured_ProjectSection;





