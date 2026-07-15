"use client";

import { useLocation, useNavigate, useParams } from "@/components/shared/navigation";
import {
  useState,
  useEffect,
  Fragment,
  Suspense,
  useRef,
} from "react";
import dynamic from "next/dynamic";
import { Combobox, Transition } from "@headlessui/react";
import { FiArrowLeft, FiSearch } from "react-icons/fi";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";



import { searchProperties } from "@/services/property";
import { Building2, Loader2Icon, Map} from "lucide-react";
import { jaipurLocalities } from "@/data/jaipurLocalities";

import City_TopSection from "@/components/home/Citytop_section";
import Featured_ProjectSection from "@/components/home/Featuredprojects_section";

const SellerHotDealsHero = dynamic(() =>
  import("@/components/hotdeals/SellerHotDealsHero")
);

const TopAgents_Section = dynamic(() =>
  import("@/components/agents/TopAgents_Section")
);

const NewLaunchProject = dynamic(() =>
  import("@/components/home/NewLaunch_Section")
);

const ExploreLocalities = dynamic(() =>
  import("@/components/home/Localities")
);

const ExploreLocalitiesCarousel = dynamic(() =>
  import("@/components/home/ExploreLocalities")
);

const Preffered_Agents = dynamic(() =>
  import("@/components/agents/Preffered_Agents")
);

const PlotCategories = dynamic(() =>
  import("@/components/home/PlotCategoriesSection")
);

const BigChunksSection = dynamic(() =>
  import("@/components/property/big-chunks-section")
);

const BigPlotsHero = dynamic(() =>
  import("@/components/property/big-plots-hero")
);

const Testimonials = dynamic(() =>
  import("@/components/home/Testimonials")
);

const FAQ = dynamic(() =>
  import("@/components/home/FAQ")
);

const WhyChoosePlotPatta = dynamic(() =>
  import("@/components/home/WhyChoosePlotPatta")
);

const SectionLoader = () => (
  <div className="h-32 flex items-center justify-center">
    <Loader2Icon className="w-6 h-6 animate-spin" />
  </div>
);


const citySEO = {
  jaipur: {
    title: "Buy Residential, Commercial Plots in Jaipur | Sell Plots Online",
    description:
      "#1 platform to buy and sell plots in Jaipur. Discover residential, commercial and industrial plots for sale or list your property online at the best prices.",
  },
  kota: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Kota",
    description:
      "#1 platform to buy and sell plots in Kota. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
  jodhpur: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Jodhpur",
    description:
      "#1 platform to buy and sell plots in Jodhpur. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
  ajmer: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Ajmer",
    description:
      "#1 platform to buy and sell plots in Ajmer. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
  kishangarh: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Kishangarh",
    description:
      "#1 platform to buy and sell plots in Kishangarh. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
  udaipur: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Udaipur",
    description:
      "#1 platform to buy and sell plots in Udaipur. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
};



const Landing = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const navigate = useNavigate();
  const { city } = useParams();





  const [selectedType, setSelectedType] = useState("Residential");
  const [propertyResults, setPropertyResults] = useState([]);
  const [step, setStep] = useState(1);
  const [localities, setLocalities] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] =
    useState(params.get("city") || "Jaipur");
  const [selectedLocality, setSelectedLocality] = useState(
    params.get("locality") || ""
  );

const [loading, setLoading] = useState(false);
const createSlug = (text) =>
  text
    ?.toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

  useEffect(() => {
    async function fetchLocalities() {
      try {
        const res = await fetch("/api/localities");
        const data = await res.json();
        const filtered = data.filter(
          (loc) =>
            loc.city.toLowerCase() === selectedCity.toLowerCase()
        );
        setLocalities(filtered);
      } catch (err) {
        console.error(err);
      }
    }
    if (selectedCity) fetchLocalities();
    setSelectedLocality("");
  }, [selectedCity]);

  const cityBannerMap = {
      Jaipur: [
        {
          image:
            "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074852/Plotpatta-banner-2_3_p5lvzp.webp",
          link: "plot/jaipur/residential/tonk-road/dpm-royal-enclave-648", 
        },
           {
          image:
            "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074851/Plotpatta-Banner_3_ln8kmk.webp",
          link: "plot/jaipur/residential/mahapura/shree-govind-residency-690", 
        },
      ],
      Kota: [
        {
          image:
            "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074852/Plotpatta-banner-2_3_p5lvzp.webp",
          link: "plot/jaipur/residential/tonk-road/dpm-royal-enclave-648",
        },
        {
          image:
            "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074851/Plotpatta-Banner_3_ln8kmk.webp",
          link: "plot/jaipur/residential/tonk-road/dpm-royal-enclave-648",
        },
      ],
      Kishangarh: [
        {
          image:
            "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074852/Plotpatta-banner-2_3_p5lvzp.webp",
          link: "plot/jaipur/residential/tonk-road/dpm-royal-enclave-648",
        },
        {
          image:
            "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074851/Plotpatta-Banner_3_ln8kmk.webp",
          link: "plot/jaipur/residential/mahapura/shree-govind-residency-690",
        },
      ],
    };
  
    const banners =
  cityBannerMap[selectedCity] || cityBannerMap["Jaipur"];



const [manualBannerIndex, setManualBannerIndex] = useState(null);

// Auto change every 24 hours for all users
const dayNumber = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
const defaultBannerIndex = dayNumber % banners.length;

// Use manual banner if user clicked arrows, otherwise use daily banner
const bannerIndex = manualBannerIndex !== null ? manualBannerIndex : defaultBannerIndex;
const activeBanner = banners[bannerIndex];

// lightweight cache for search
const cache = useRef({});

const goNext = () => {
  setManualBannerIndex((prev) => {
    const current = prev !== null ? prev : defaultBannerIndex;
    return (current + 1) % banners.length;
  });
};

const goPrev = () => {
  setManualBannerIndex((prev) => {
    const current = prev !== null ? prev : defaultBannerIndex;
    return current === 0 ? banners.length - 1 : current - 1;
  });
};

  useEffect(() => {
  const delay = setTimeout(async () => {
    if (query.length > 1) {
      try {
        const data = await searchProperties(
          null,        // token (if not needed)
          null,        // options (if not needed)
          query,
          selectedCity
        );

        setPropertyResults(data || []);
      } catch (err) {
        console.error(err);
      }
    } else {
      setPropertyResults([]);
    }
  }, 300);

  return () => clearTimeout(delay);
}, [query, selectedCity]);

const filteredLocalities =
  query === ""
    ? localities
    : localities.filter((loc) =>
        loc.locality.toLowerCase().includes(query.toLowerCase())
      );

const combinedResults = {
  properties: propertyResults,
  localities: filteredLocalities.slice(0, 5),
};

const handleCityChange = (city) => {
  setSelectedCity(city);

  if (city.toLowerCase() === "jaipur") {
    navigate(`/${city.toLowerCase()}`); // other cities
  }
};

useEffect(() => {
  const delay = setTimeout(async () => {
    if (query.length > 1) {
      const key = `${query}-${selectedCity}`;

      // 🔥 cache hit
      if (cache.current[key]) {
        setPropertyResults(cache.current[key]);
        return;
      }
      try {
        setLoading(true);

        const data = await searchProperties(null, null, query, selectedCity);

        cache.current[key] = data;
        setPropertyResults(data || []);

      } catch (err) {
        console.error(err);
        setLoading(false);
      }

    } else {
      setPropertyResults([]);
    }
  }, 500); // ⬅️ increased debounce

  return () => clearTimeout(delay);
}, [query, selectedCity]);

 const handleSearch = () => {


  let path = "";

  if (selectedCity !== "All") {
    path += `/${selectedCity.toLowerCase()}`;
  }

  if (selectedType !== "All") {
    path += `/${selectedType.toLowerCase()}-plots`;
  }

  if (selectedLocality && selectedLocality !== "All") {
    path += `/${selectedLocality
      .toLowerCase()
      .replace(/\s+/g, "-")}`;
  }

  navigate(path || "/properties");
};

useEffect(() => {
  if (city) {
    setSelectedCity(
      city.charAt(0).toUpperCase() + city.slice(1)
    );
  } else {
    setSelectedCity("Jaipur");
  }
}, [city]);

const handleSelect = (item) => {
  if (typeof item === "object" && item.id) {
    const title = createSlug(item.title);

    navigate(
      `/properties/${title}-${item.id}`
    );
  } else {
    setSelectedLocality(item);
  }
};

const currentCitySlug = (city || "jaipur").toLowerCase();
const seo = citySEO[currentCitySlug] || citySEO["jaipur"];

// helper removed: unused


const canonicalUrl = `https://plotpatta.com${location.pathname}${location.search}`;

const landingSchema = {
  "@context": "https://schema.org",
  "@graph": [

    {
  
 "@id": "https://plotpatta.com/#organization",
  "@type": "Organization",
  "name": "Plot Patta",
  "alternateName": "PlotPatta",
  "url": "https://plotpatta.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png",
    "width": 600,
    "height": 60
  },
  "image": "https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png",
  "description": "PlotPatta is a real estate platform offering verified residential and industrial plot listings across Rajasthan, with price comparisons and locality insights.",
  "sameAs": [
    "https://www.instagram.com/plotpatta/",
    "https://www.facebook.com/p/Plotpattacom-61575751906222/",
    "https://www.youtube.com/@PlotPatta",
    "https://x.com/Plotpattaindia",
    "https://in.linkedin.com/company/plotpatta"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Parshavnath Pleasant, F-902, Kunadi, Electricity Board Area, Girdharpura",
    "addressLocality": "Kota",
    "addressRegion": "Rajasthan",
    "postalCode": "324008",
    "addressCountry": "IN"
  },
  "telephone": "+91-8955665566",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91-8955665566",
      "contactType": "Customer Service",
      "areaServed": "IN",
      "availableLanguage": ["Hindi", "English"]
    }
  ]
},
{
  
  "@id": `${canonicalUrl}#realestateagent`,
  "@type": "RealEstateAgent",
  "name": "Plot Patta",
  "url": canonicalUrl,
  "parentOrganization": {
    "@id": "https://plotpatta.com/#organization"
  },

  "logo": {
    "@type": "ImageObject",
    "url": "https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png",
    "width": 600,
    "height": 60
  },
    "image": "https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png",
  "sameAs": [
    "https://www.instagram.com/plotpatta/",
    "https://www.facebook.com/p/Plotpattacom-61575751906222/",
    "https://www.youtube.com/@PlotPatta",
    "https://x.com/Plotpattaindia",
    "https://in.linkedin.com/company/plotpatta"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Parshavnath Pleasant, F-902, Kunadi, Electricity Board Area, Girdharpura",
    "addressLocality": "Kota",
    "addressRegion": "Rajasthan",
    "postalCode": "324008",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "25.205699920654297",
    "longitude": "75.83876037597656"
  },
  "telephone": "+91-8955665566",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91-8955665566",
      "contactType": "Customer Service",
      "areaServed": "IN",
      "availableLanguage": ["Hindi", "English"]
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "19:00"
    }
  ],
  "priceRange": "₹₹"
},
{
  "@type": "WebSite",
  "@id": "https://plotpatta.com/#website",
  "name": "PlotPatta",
  "url": "https://plotpatta.com",

  "publisher": {
    "@id": "https://plotpatta.com/#organization"
  },

  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://plotpatta.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}

  ]
};

useEffect(() => {
  if (city === "jaipur") {
    navigate("/", { replace: true });
  }
}, [city, navigate]);

  useEffect(() => {
    banners.forEach((banner) => {
      const img = new Image();
      img.src = banner.image;
    });
  }, [selectedCity, banners]);

useEffect(() => {
  const nextIndex = (bannerIndex + 1) % banners.length;

  const img = new Image();
  img.src = banners[nextIndex].image;
}, [bannerIndex, banners]);

const [displayedBanner, setDisplayedBanner] = useState(
  banners[defaultBannerIndex].image
);

useEffect(() => {
  const img = new Image();
  img.src = activeBanner.image;

  img.onload = () => {
    setDisplayedBanner(activeBanner.image);
  };
}, [activeBanner.image]);


  return (
    <>
<Helmet prioritizeSeoTags defer={false} key={currentCitySlug}>
  <title>{seo.title}</title>

<link
  rel="preload"
  as="image"
  href="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074852/Plotpatta-banner-2_3_p5lvzp.webp"
/>
<link
  rel="preload"
  as="image"
  href="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074851/Plotpatta-Banner_3_ln8kmk.webp"
/>

  <meta
    name="description"
    content={seo.description}
    data-react-helmet="true"
  />

  {/* ✅ OG */}
  <meta property="og:title" content={seo.title} />
  <meta property="og:description" content={seo.description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:type" content="website" />

  {/* ✅ Canonical */}
  <link rel="canonical" href={canonicalUrl} />

  {/* ✅ Schema */}
  <script type="application/ld+json">
    {JSON.stringify(landingSchema)}
  </script>
</Helmet>

      {/* ================= HERO ================= */}
       <div>
<div
  onClick={() => navigate(activeBanner.link)}
  className="
    group
    hidden sm:block
    relative w-full
    h-[396px]
    min-h-0
    mb-20
    transition-all duration-700
    cursor-pointer
    overflow-visible
    bg-gradient-to-br from-[#1F4B43] via-[#2f6f62] to-yellow-300
  "
  fetchPriority="high"
loading="eager"
>
<img
  key={displayedBanner}
  src={displayedBanner || activeBanner.image}
  alt="Banner"
  loading="eager"
  fetchPriority="high"
  className="
   absolute inset-0
    w-full h-full
    object-cover
    transition-opacity duration-200
  "
/>
<div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/5 to-black/20 pointer-events-none" />
     
               {/* Left Button */}
{banners.length > 1 && (
  <>
 <button
  onClick={(e) => {
    e.stopPropagation();
    goPrev();
  }}
  className="
    absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20
    w-10 h-10 rounded-full
    bg-black/50 backdrop-blur-md
    border border-white/20
    text-white text-lg
    flex items-center justify-center

    opacity-0
    group-hover:opacity-100

    transition-all duration-300
    hover:bg-white/25 hover:scale-105
    shadow-[0_4px_20px_rgba(0,0,0,0.12)]
  "
>
  ‹
</button>

<button
  onClick={(e) => {
    e.stopPropagation();
    goNext();
  }}
  className="
    absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20
    w-10 h-10 rounded-full
    bg-black/50 backdrop-blur-md
    border border-white/20
    text-white text-lg
    flex items-center justify-center

    opacity-0
    group-hover:opacity-100

    transition-all duration-300
    hover:bg-white/25 hover:scale-105
    shadow-[0_4px_20px_rgba(0,0,0,0.12)]
  "
>
  ›
</button>
  </>
)}


               <div className="absolute inset-x-0 -bottom-20 z-10 flex justify-center px-4 md:px-8">
                 <div
className="
hidden sm:flex
w-full
max-w-[850px]
flex-col
items-center
"
                   onClick={(e) => e.stopPropagation()}
                 >
                   {/* Desktop */}
                  <div className="w-full max-w-[850px] min-h-[120px] bg-yellow-300 px-5 py-5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.18)]">

    <div className="flex flex-col md:flex-row gap-4 items-end">

      {/* CITY */}
      <div className="flex flex-col flex-1">
        <label className="text-sm font-medium text-gray-700 mb-1">
          City
        </label>

        <Select value={selectedCity} onValueChange={handleCityChange}>
          <SelectTrigger className="h-12 rounded-xl bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Kota">Kota</SelectItem>
            <SelectItem value="Jaipur">Jaipur</SelectItem>
            <SelectItem value="Kishangarh">Kishangarh</SelectItem>
            <SelectItem value="Jodhpur">Jodhpur</SelectItem>
            <SelectItem value="Ajmer">Ajmer</SelectItem>
            <SelectItem value="Udaipur">Udaipur</SelectItem>
            
          </SelectContent>
        </Select>
      </div>

      {/* TYPE */}
      <div className="flex flex-col flex-1">
        <label className="text-sm font-medium text-gray-700 mb-1">
          Property Type
        </label>

        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="h-12 rounded-xl bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Residential">Residential</SelectItem>
            <SelectItem value="Commercial">Commercial</SelectItem>
            <SelectItem value="Industrial">Industrial</SelectItem>
            <SelectItem value="Farmhouse">Farmhouse</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* SEARCH INPUT */}
      <div className="flex flex-col flex-[2]">
        <label className="text-sm font-medium text-gray-700 mb-1">
          Search
        </label>

        <Combobox value={selectedLocality} onChange={handleSelect}>
          <div className="relative">

            <Combobox.Input
              className="w-full h-12 rounded-xl border border-gray-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-[#1F4B43]/20 focus:border-[#1F4B43]"
              placeholder="Search projects or localities..."
              onChange={(e) => setQuery(e.target.value)}
              displayValue={(item) =>
                typeof item === "string" ? item : item?.title || ""
              }
            />

         <Transition as={Fragment}>
  <Combobox.Options className="absolute left-0 right-0 top-full mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-2xl max-h-80 overflow-auto z-[60]">

    {/* 🔄 Loading */}
    {loading && (
      <div className="flex items-center gap-2 px-4 py-3 text-sm text-gray-500">
        <Loader2Icon className="w-4 h-4 animate-spin" />
        Searching...
      </div>
    )}

    {/* 🏠 Projects */}
    {!loading && combinedResults.properties.length > 0 && (
      <div className="py-2">
        <div className="px-4 pb-1 text-[11px] font-semibold text-gray-900 uppercase tracking-wide">
          Projects
        </div>

        {combinedResults.properties.map((prop) => (
          <Combobox.Option key={prop.id} value={prop}>
            {({ active }) => (
              <div
                className={`px-4 py-3 flex items-center gap-3 cursor-pointer transition ${
                  active ? "bg-[#1F4B43]/10" : ""
                }`}
              >
                {/* ICON */}
                <div className="p-2 bg-[#1F4B43]/10 rounded-lg">
                  <Building2 className="w-4 h-4 text-[#1F4B43]" />
                </div>

                {/* TEXT */}
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-800">
                    {prop.title}
                  </span>
                  <span className="text-xs text-gray-500">
                    {prop.locality}, {prop.city}
                  </span>
                </div>
              </div>
            )}
          </Combobox.Option>
        ))}
      </div>
    )}

    {/* 📍 Localities */}
    {!loading && combinedResults.localities.length > 0 && (
      <div className="py-2 border-t border-gray-100">
        <div className="px-4 pb-1 text-[11px] font-semibold text-gray-900 uppercase tracking-wide">
          Localities
        </div>

        {combinedResults.localities.map((loc) => (
          <Combobox.Option key={loc.locality} value={loc.locality}>
            {({ active }) => (
              <div
                className={`px-4 py-3 flex items-center gap-3 cursor-pointer transition ${
                  active ? "bg-[#1F4B43]/10" : ""
                }`}
              >
                {/* ICON */}
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Map className="w-4 h-4 text-gray-600" />
                </div>

                {/* TEXT */}
                <span className="text-sm text-gray-700">
                  {loc.locality}
                </span>
              </div>
            )}
          </Combobox.Option>
        ))}
      </div>
    )}

    {/* ❌ Empty */}
    {!loading &&
      combinedResults.properties.length === 0 &&
      combinedResults.localities.length === 0 && (
        <div className="px-4 py-6 text-center text-gray-400 text-sm">
          No results found
        </div>
      )}
  </Combobox.Options>
</Transition>
          </div>
        </Combobox>
      </div>

      {/* SEARCH BUTTON */}
      <Button
        onClick={handleSearch}
       
        className="h-12 px-6 bg-[#1F4B43] text-white rounded-xl"
        
      >
        <FiSearch />
      </Button>
    </div>
  </div>
                 </div>
               </div>
             </div>
             <div className="block sm:hidden relative w-full bg-center mb-8">
               <div className="w-full bg-gradient-to-br from-green-200 via-green-100 to-white pb-8 border-b border-emerald-200  pt-24 px-6 md:px-20 text-center">
                 <div className="max-w-3xl mx-auto pt-4">
                   <p className="text-sm uppercase tracking-wide font-semibold text-emerald-700 mb-2">
                     🏡 One platform. Every plot solution
                   </p>
                   <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                     Buy, Sell & Discover Plots
                   </h2>
                   <p className="mt-4 text-base md:text-lg text-gray-600">
                     Explore verified listings, pre-launch deals, top city projects,
                     and more — all in one place.
                   </p>
                 </div>
     
               <div className="sm:hidden mt-6">
<div className="w-full max-w-5xl bg-yellow-300 p-5 md:p-6 rounded-2xl shadow-xl">


  {/* STEP 1 */}
  {step === 1 && (
    <div className="flex gap-2">

      <Select value={selectedCity} onValueChange={handleCityChange}>
        <SelectTrigger className="h-11 rounded-xl bg-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Kota">Kota</SelectItem>
            <SelectItem value="Jaipur">Jaipur</SelectItem>
            <SelectItem value="Kishangarh">Kishangarh</SelectItem>
            <SelectItem value="Jodhpur">Jodhpur</SelectItem>
            <SelectItem value="Ajmer">Ajmer</SelectItem>
            
            <SelectItem value="Udaipur">Udaipur</SelectItem>
        </SelectContent>
      </Select>

      <Select value={selectedType} onValueChange={setSelectedType}>
        <SelectTrigger className="h-11 rounded-xl bg-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Residential">Residential</SelectItem>
          <SelectItem value="Commercial">Commercial</SelectItem>
          <SelectItem value="Industrial">Industrial</SelectItem>
          <SelectItem value="Farmhouse">Farmhouse</SelectItem>
        </SelectContent>
      </Select>

      <button
        className="bg-[#1F4B43] text-white px-4 rounded-xl flex items-center justify-center"
        onClick={() => setStep(2)}
      >
        <FiSearch />
      </button>
    </div>
  )}

  {/* STEP 2 (SEARCH MODE) */}
 {step === 2 && (
  <div className="fixed inset-0 bg-white z-[9999] flex flex-col">

    {/* 🔹 HEADER */}
    <div className="flex items-center gap-3 px-4 py-3 border-b">
      <button onClick={() => setStep(1)}>
        <FiArrowLeft className="text-lg" />
      </button>
      <span className="text-sm font-medium">Search</span>
    </div>

    {/* 🔹 CONTENT */}
    <div className="flex-1 overflow-y-auto p-4">

      <Combobox value={selectedLocality} onChange={handleSelect}>
        <div className="relative">

          {/* INPUT */}
          <Combobox.Input
            autoFocus
            className="w-full h-12 rounded-xl border border-gray-300 px-4 text-sm outline-none focus:ring-2 focus:ring-[#1F4B43]/20"
            placeholder="Search projects or localities..."
            onChange={(e) => setQuery(e.target.value)}
            displayValue={(item) =>
              typeof item === "string" ? item : item?.title || ""
            }
          />

          {/* DROPDOWN */}
          <Combobox.Options className="mt-3 w-full bg-white rounded-xl max-h-[65vh] overflow-auto">

            {/* 🔄 Loading */}
            {loading && (
              <div className="flex items-center gap-2 px-4 py-3 text-sm text-gray-500">
                <Loader2Icon className="w-4 h-4 animate-spin" />
                Searching...
              </div>
            )}

            {/* 🏠 Projects */}
            {!loading && combinedResults.properties.length > 0 && (
              <div className="py-2">
                <div className="px-4 pb-1 text-xs font-semibold text-gray-400 uppercase">
                  Projects
                </div>

                {combinedResults.properties.map((prop) => (
                  <Combobox.Option key={prop.id} value={prop}>
                    {({ active }) => (
                      <div
                        className={`px-4 py-3 flex items-center gap-3 ${
                          active ? "bg-gray-100" : ""
                        }`}
                      >
                        {/* Gradient Icon */}
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0f2a2a] to-[#2e3f4f] flex items-center justify-center">
                          <div className="w-3 h-3 bg-white rounded-sm"></div>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-sm font-medium">
                            {prop.title}
                          </span>
                          <span className="text-xs text-gray-500">
                            {prop.locality}, {prop.city}
                          </span>
                        </div>
                      </div>
                    )}
                  </Combobox.Option>
                ))}
              </div>
            )}

            {/* 📍 Localities */}
            {!loading && combinedResults.localities.length > 0 && (
              <div className="py-2 border-t border-gray-100">
                <div className="px-4 pb-1 text-xs font-semibold text-gray-400 uppercase">
                  Localities
                </div>

                {combinedResults.localities.map((loc) => (
                  <Combobox.Option key={loc.locality} value={loc.locality}>
                    {({ active }) => (
                      <div
                        className={`px-4 py-3 flex items-center gap-3 ${
                          active ? "bg-gray-100" : ""
                        }`}
                      >
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gray-700 to-gray-400 flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>

                        <span className="text-sm">
                          {loc.locality}
                        </span>
                      </div>
                    )}
                  </Combobox.Option>
                ))}
              </div>
            )}

            {/* EMPTY */}
            {!loading &&
              combinedResults.properties.length === 0 &&
              combinedResults.localities.length === 0 && (
                <div className="px-4 py-6 text-center text-gray-400 text-sm">
                  No results found
                </div>
              )}
          </Combobox.Options>
          
        </div>
      </Combobox>
        <div className="p-4 border-t bg-white">
  <Button
  onClick={handleSearch}
 
  className="h-11 px-5 rounded-xl text-sm font-semibold items-center gap-2 transition-all duration-200"
>
  <FiSearch className="text-base" />
  Search
</Button>
    </div>
    </div>
      {/* 🔹 Branding + Trust Line */}
<div className="flex flex-col items-center text-center space-y-2 mb-6">

  {/* BRAND */}
  <h2 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-[#1F4B43] to-[#3FA796] bg-clip-text text-transparent">
    PlotPatta.com
  </h2>

  {/* TAGLINE */}
  <p className="text-sm md:text-base text-gray-500 font-medium tracking-wide">
    Plot milega, <span className="text-[#1F4B43] font-semibold">Yahin Milega</span>
  </p>

</div>
  </div>
)}
</div>
        </div>
               </div>
             </div>
           </div>

<City_TopSection selectedCity={selectedCity} />
<Featured_ProjectSection selectedCity={selectedCity} />

<Suspense fallback={<SectionLoader />}>
  <SellerHotDealsHero />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <TopAgents_Section selectedCity={selectedCity} />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <NewLaunchProject selectedCity={selectedCity} />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  {selectedCity === "Jaipur" ? (
    <ExploreLocalitiesCarousel 
      city="Jaipur" 
      localities={jaipurLocalities}
      tagline="Discover premium plots in Jaipur's most prestigious locations."
      viewAllLink="/jaipur/residential-plots"
    />
  ) : (
    <ExploreLocalities selectedCity={selectedCity} />
  )}
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <Preffered_Agents selectedCity={selectedCity} />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <PlotCategories selectedCity={selectedCity} />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <BigChunksSection selectedCity={selectedCity} />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <BigPlotsHero />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <Testimonials selectedCity={selectedCity} />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <FAQ />
</Suspense>

<Suspense fallback={<SectionLoader />}>
  <WhyChoosePlotPatta />
</Suspense>
    </>
  );
};

export default Landing;


















