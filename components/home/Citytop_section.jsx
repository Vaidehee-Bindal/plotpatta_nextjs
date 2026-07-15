"use client";

import { useEffect, useMemo } from "react";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { getCityTopProjects } from "@/services/property";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import CitytopProject_Card from "@/components/home/Citytop_card";

function seededRandom(seed) {
  let x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function dailyShuffle(arr) {
  if (!Array.isArray(arr)) return [];

  const dateSeed = new Date()
    .toISOString()
    .slice(0, 10);

  let seed = [...dateSeed].reduce(
    (a, c) => a + c.charCodeAt(0),
    0
  );

  const result = [...arr];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(
      seededRandom(seed++) * (i + 1)
    );

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

const City_TopSection = ({ selectedCity }) => {

  const {
    loading: loadingProjects,
    data: cityTopProjects = [],
    fn: fnCityTopProjects,
  } = useFetch(getCityTopProjects, {});

  // Optimized fetch
useEffect(() => {
  const timer = setTimeout(() => {
    fnCityTopProjects({
      city: selectedCity,
      limit: 6,
    });
  }, 200);

  return () => clearTimeout(timer);
}, [selectedCity]);

  // Optimized filtering
  const filteredProjects = useMemo(() => {
    if (!selectedCity) return cityTopProjects;

    return cityTopProjects.filter(
      (project) =>
        project?.city?.toLowerCase() ===
        selectedCity.toLowerCase()
    );

  }, [cityTopProjects, selectedCity]);

  // Optimized shuffle
  const shuffledProjects = useMemo(() => {
    return dailyShuffle(filteredProjects).slice(0, 6);

  }, [filteredProjects]);

  return (
    <section className="container mx-auto px-3 lg:px-20 md:px-28 relative sm:pt-4 md:pt-6">

      {/* Heading */}
      <div className="flex justify-between items-center px-2 mb-4">

        <div className="flex flex-col items-start text-start w-full">

          <div className="relative">

            <h1 className="text-xl md:text-2xl font-extrabold text-gray-900 pb-2">
              City's Top Projects
            </h1>

            <span className="absolute left-0 -bottom-1 w-12 h-1 bg-gray-800 rounded-full"></span>

          </div>

          <p className="mt-3 text-gray-600 text-sm md:text-base">

            {selectedCity
              ? `Discover exclusive projects in ${selectedCity}`
              : "Discover the city's most exclusive projects."}

          </p>

        </div>
      </div>

      {/* Loader */}
      {loadingProjects ? (

        <div className="w-full py-10">
          <BarLoader
            width="100%"
            color="#36d7b7"
          />
        </div>

      ) : shuffledProjects.length > 0 ? (

        <Carousel
          opts={{
            align: "start",
            containScroll: "trimSnaps",
            dragFree: true,
          }}
          className="w-full"
        >

          <CarouselContent className="-ml-2">

            {shuffledProjects.map((job) => (

              <CarouselItem
                key={job.id}
                className="
                  pl-2
                  basis-[92%]
                  sm:basis-[88%]
                  md:basis-[88%]
                  lg:basis-full
                "
              >

                <div className="content-visibility-auto contain-intrinsic-size-[500px]">

                  <CitytopProject_Card
                    job={job}
                    savedInit={job?.saved?.length > 0}
                  />

                </div>

              </CarouselItem>

            ))}

          </CarouselContent>

          {/* Desktop Nav */}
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

        <div className="text-center text-gray-500 text-lg py-10">
          No Properties Found 😢
        </div>

      )}
    </section>
  );
};

export default City_TopSection;





