"use client";

import agents from "@/data/TopBrokers";
import AgentCard from "@/components/agents/AgentCard";
import { useEffect, useMemo, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

const TopAgents_Section = ({ selectedCity = "All" }) => {
  const carouselApi = useRef(null);

  const [scrollCount, setScrollCount] = useState(1);
  const [displayAgents, setDisplayAgents] = useState([]);

  useEffect(() => {
    const update = () => {
      setScrollCount(window.innerWidth < 640 ? 1 : 2);
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  const filteredAgents = useMemo(() => {
    return agents
      .filter((agent) => {
        if (!agent?.preferred) return false;

        // Only priority between 1–10
        if (!agent?.priority || agent.priority < 1 || agent.priority > 10) {
          return false;
        }

        // City filter
        if (selectedCity === "All") return true;

        return (
          agent.workingLocation?.city?.toLowerCase() ===
          selectedCity.toLowerCase()
        );
      })
      .sort((a, b) => b.priority - a.priority);
  }, [selectedCity]);

  // Shuffle initially and every hour
  useEffect(() => {
    const shuffleAgents = () => {
      setDisplayAgents(shuffleArray(filteredAgents));
    };

    // Initial shuffle
    shuffleAgents();

    // Shuffle every 1 hour
    const interval = setInterval(
      shuffleAgents,
      60 * 60 * 1000 // 1 hour
    );

    return () => clearInterval(interval);
  }, [filteredAgents]);

  if (!displayAgents.length) return null;

  return (
    <section className="mt-10 sm:mt-16 mb-8 px-2">
      <div className="container mx-auto px-2 sm:px-4 lg:px-20 relative">
        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900">
            Plotpatta Top Agents
          </h2>

          <span className="block w-12 h-1 bg-gray-800 rounded-full mt-1"></span>

          <p className="mt-2 text-gray-600 text-sm sm:text-base">
            Trusted agents in {selectedCity}
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          className="w-full"
          opts={{
            align: "start",
            loop: false,
            slidesToScroll: scrollCount,
          }}
          setApi={(api) => (carouselApi.current = api)}
        >
          <CarouselContent className="-ml-2">
            {displayAgents.map((agent) => (
              <CarouselItem
                key={agent.id}
                className="pl-2 basis-[100%] sm:basis-[85%] md:basis-[50%] lg:basis-[50%]"
              >
                <AgentCard agent={agent} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Controls */}
          <div className="hidden md:flex absolute -top-14 right-14 gap-2 z-10">
            <CarouselPrevious className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
              <FaChevronLeft />
            </CarouselPrevious>

            <CarouselNext className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
              <FaChevronRight />
            </CarouselNext>
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default TopAgents_Section;

/* ---------------- UTILS ---------------- */
function shuffleArray(array) {
  if (!Array.isArray(array)) return [];

  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}




