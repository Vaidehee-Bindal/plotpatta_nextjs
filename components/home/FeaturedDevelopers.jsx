"use client";

import React, { useMemo, useRef, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { useNavigate } from "@/components/shared/navigation";

/* ================= DATA ================= */
const developers = [
  {
    name: "JDB Group",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1767871212/9ee917a2-b27a-4eda-9dbc-066e4b2ab92d.png",
    link: "/properties/178-defined-world-city-phase-2",
  },
  {
    name: "Gokuldham Group",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1767871312/ceaac63e-2b2a-455f-917f-ced9c7a00f10.png",
    link: "/properties/193-shree-krishnam-bagh",
  },
  {
    name: "Grah Virasat BuildMart Pvt Ltd",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1767870042/91811207-2f25-428d-908d-b24a0a2d21a6.png",
    link: "/properties/195-aqua-vista",
  },
  {
    name: "KP Balaji Group",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1765897042/logo_2_n7n8ky.png",
    link: "/properties/197-dwarika-the-modern-town",
  },
  {
    name: "R-tech Group",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1767869997/0f7dd186-692a-415c-b2dc-8b1e1e1364c4.png",
    link: "/properties/215-palmera-garden",
  },
  {
    name: "One Realty",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1766785593/AN_One_Logo_1_jvtc2v.png",
    link: "/properties/310-adarsh-nagar-one",
  },
  {
    name: "Shree Vrindavan Real Estate",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1765896593/logo_1_gmcjmx.png",
    link: "/properties/199-vrindavan-green-valley",
  },
  {
    name: "Manglam Group",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1767872411/0303745d-2a31-4e4a-a2ac-21fa0a898854.png",
    link: "/properties/127-manglam-foresta",
  },
  {
    name: "Dream Yug",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1765896413/logo-2025-07-12-06-45-03-3072_u9a5m3.png",
    link: "/properties/210-gunsagar-valley",
  },
  {
    name: "Orilite Lifespaces",
    city: "Kota",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1765893425/Ols_logo_kjqbr5.png",
    link: "/properties/234-gardenia-plots-villas",
  },
  {
    name: "Shubham Group",
    city: "Kota",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1765896018/logo_accqpc.png",
    link: "/properties/228-north-x",
  },
  {
    name: "Adinath Builders & Colonizers",
    city: "Kota",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1765896172/IMG-20251213-WA0034_-_Devendra_Tanwar_edy4yy.jpg",
    link: "/properties/236-adinath-palms",
  },
  {
    name: "Mahalaxmi Developers and Sai Madhav Group",
    city: "Kota",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1765896015/logo-scaled_nnesap.webp",
    link: "/properties/229-saffron-city",
  },
  {
    name: "Landedge Group",
    city: "Jaipur",
    logo: "https://res.cloudinary.com/dz6qkksvj/image/upload/v1767870094/3ffad218-7743-45b8-90d2-4af6501be90f.png",
    link: "/properties/238-kapish-residency",
  },
];

/* ================= CARD ================= */
const DeveloperCard = ({ developer }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(developer.link)}
      className="flex items-center justify-center
      h-36 sm:h-40 px-4 cursor-pointer
      transition-transform duration-300 hover:scale-105"
    >
      <img
        src={developer.logo}
        alt={developer.name}
        className="h-20 sm:h-24 md:h-26 w-auto object-contain"
      />
    </div>
  );
};

/* ================= SECTION ================= */
const FeaturedDevelopers = ({ selectedCity }) => {
  const carouselApi = useRef(null);
  const autoScrollRef = useRef(null);

  const filteredDevelopers = useMemo(() => {
    if (!selectedCity || selectedCity === "All") return developers;
    return developers.filter(
      (dev) => dev.city.toLowerCase() === selectedCity.toLowerCase()
    );
  }, [selectedCity]);

  /* ---------- AUTO SCROLL ---------- */
  useEffect(() => {
    if (!carouselApi.current) return;

    autoScrollRef.current = setInterval(() => {
      carouselApi.current.scrollNext();
    }, 4000); // 3 sec

    return () => clearInterval(autoScrollRef.current);
  }, []);

  if (!filteredDevelopers.length) return null;

  return (
    <section className="mt-10 mb-14 px-2 sm:mt-20">
      <div className="container mx-auto px-3 lg:px-20">

        {/* Heading */}
        <div className="px-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 inline-block">
            Featured Developers
            <span className="block w-12 h-1 bg-green-600 rounded-full mt-1"></span>
          </h2>
          <p className="mt-2 text-gray-600 text-sm max-w-md">
            Trusted developers with verified projects in {selectedCity}.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative mt-6"
          onMouseEnter={() => clearInterval(autoScrollRef.current)}
          onMouseLeave={() => {
            autoScrollRef.current = setInterval(() => {
              carouselApi.current.scrollNext();
            }, 3000);
          }}
        >
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full"
            setApi={(api) => (carouselApi.current = api)}
          >
            <CarouselContent className="-ml-1">
              {filteredDevelopers.map((developer, index) => (
                <CarouselItem
                  key={index}
                  className="px-2 basis-[70%] sm:basis-1/2 md:basis-1/3 xl:basis-1/4"
                >
                  <DeveloperCard developer={developer} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Controls */}
            <div className="hidden md:flex absolute -top-14 right-16 gap-2 z-10">
              <CarouselPrevious className="p-2 rounded-full bg-gray-200 hover:bg-gray-300">
                <FaChevronLeft />
              </CarouselPrevious>
              <CarouselNext className="p-2 rounded-full bg-gray-200 hover:bg-gray-300">
                <FaChevronRight />
              </CarouselNext>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDevelopers;





