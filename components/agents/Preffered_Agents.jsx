"use client";

import React, { useMemo } from "react";
import BrokerCard from "@/components/agents/BrokerCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

/* ================= DATA ================= */
const brokers = [
      {
    name: "Priyam Dahlan",
    city: "Jaipur",
    agentImage:
      "",
    badge:
      "",
    company: "Divine Group",
    companyLogo:
      "",
    since: "2021",
    buyers: "400+",
    saleCount: 100,
    rentCount: 14,
    contact: {
      phone: "+91-6376307807",
      email: "ppriyamdahlan@gmail.com",
      location: "Jaipur, Rajasthan",
    },
  },
  {
    name: "Ramavtar Sharma",
    city: "Jaipur",
    agentImage:
      "",
    badge:
      "",
    company: "Aashirwad Homes",
    companyLogo:
      "",
    since: "2015",
    buyers: "400+",
    saleCount: 150,
    rentCount: 98,
    contact: {
      phone: "+91-8209221503",
      email: "ankush@infixmax.com",
      location: "Jaipur, Rajasthan",
    },
  },
  {
    name: "Nitesh Saini",
    city: "Kota",
    agentImage:
      "",
    badge:
      "",
    company: "Independent Agent",
    companyLogo:
      "",
    since: "2021",
    buyers: "300+",
    saleCount: 100,
    rentCount: null,
    contact: {
      phone: "+91-9928908774",
      email: "chandan@homerealty.in",
      location: "Kota, Rajasthan",
    },
  },
  {
    name: "Darsh Properties",
    city: "Kota",
    agentImage:
      "",
    badge:
      "",
    company: "Darsh Properties",
    companyLogo:
      "",
    since: "2011",
    buyers: "500+",
    saleCount: 200,
    rentCount: null,
    contact: {
      phone: "+91-9829048519",
      email: "contact@proprelator.com",
      location: "Kota, Rajasthan",
    },
  },
  {
    name: "Abhishek",
    city: "Jaipur",
    agentImage:
      "",
    badge:
      "",
    company: "Khedapati Realty",
    companyLogo:
      "",
    since: "2020",
    buyers: "200+",
    saleCount: 100,
    rentCount: 98,
    contact: {
      phone: "+91-6377650944",
      email: "ankush@infixmax.com",
      location: "Jaipur, Rajasthan",
    },
  },
  {
    name: "Mukesh Jain",
    city: "Kota",
    agentImage:
      "",
    badge:
      "",
    company: "Nakshatra Associates",
    companyLogo:
      "",
    since: "2015",
    buyers: "100+",
    saleCount: 50,
    rentCount: null,
    contact: {
      phone: "+91-9680036055",
      email: "contact@proprelator.com",
      location: "Kota, Rajasthan",
    },
  },
];

/* ================= COMPONENT ================= */
const Preffered_Agents = ({ selectedCity = "All" }) => {
  const filteredBrokers = useMemo(() => {
    if (!selectedCity || selectedCity === "All") return brokers;
    return brokers.filter(
      (broker) =>
        broker.city.toLowerCase() === selectedCity.toLowerCase()
    );
  }, [selectedCity]);

  if (!filteredBrokers.length) return null;

  return (
    <section className="mt-10 mb-14 px-2 sm:mt-20">
      <div className="container mx-auto px-3 lg:px-20">
        {/* Heading */}
        <div className="px-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 inline-block">
            Plotpatta Preferred Agents
            <span className="block w-12 h-1 bg-gray-800 rounded-full mt-1"></span>
          </h2>
          <p className="mt-2 text-gray-600 text-sm max-w-md">
            Explore top property deals with trusted agents in {selectedCity}.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative mt-6">
          <Carousel opts={{ align: "start" }} className="w-full">
            <CarouselContent className="-ml-1">
              {filteredBrokers.map((broker, index) => (
                <CarouselItem
                  key={index}
                  className="px-2 basis-[90%] sm:basis-1/2 md:basis-1/3 xl:basis-1/4"
                >
                  <BrokerCard broker={broker} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation */}
            <div className="hidden md:flex absolute -top-14 right-16 gap-2 z-10">
              <CarouselPrevious className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
                <FaChevronLeft />
              </CarouselPrevious>
              <CarouselNext className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
                <FaChevronRight />
              </CarouselNext>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Preffered_Agents;





