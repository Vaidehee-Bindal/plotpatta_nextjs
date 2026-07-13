"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { BarLoader } from "react-spinners";
import { getBigchunks, getHotDeals, getProperties } from "@/services/property";
import { FaDownload, FaCheckCircle, FaTimesCircle, FaFire, FaStar, FaList, FaPlus } from "react-icons/fa";
import {updateHiringStatus } from "@/services/property";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* eslint-disable react/prop-types */
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Ruler,
  MoveHorizontal,
  LayoutGrid,
  BadgeCheck,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@/components/shared/navigation";
import useFetch from "@/hooks/use-fetch";


import { MdVerified } from "react-icons/md";
import useEmblaCarousel from "embla-carousel-react";

// 🔽 Reusable Card Component
const ProjectCard = ({ item }) => {

    const [verified, setVerified] = useState(item.verified || false);
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const scrollPrev = useCallback(() => {
      if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);
    const scrollNext = useCallback(() => {
      if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

      const { loading: loadingHiringStatus, fn: fnHiringStatus } = useFetch(
    updateHiringStatus,
    {
      job_id: item.id,
    }
  );

    const navigate = useNavigate();


          const slugify = useCallback((text) => (
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
  ), []);


  
  const formatPrice = (price) => {
  if (!price || price <= 0) return null; // handle zero/negative
  const num = Number(price);
  if (num >= 1e7) return `₹ ${(num / 1e7).toFixed(2)} Cr`;
  if (num >= 1e5) return `₹ ${(num / 1e5).toFixed(2)} Lac`;
  return `₹ ${num.toLocaleString("en-IN")}`;
};

const priceDisplay = useMemo(() => {
  const min = item?.min_price || item?.price;
  const max = item?.max_price;

  // Check if both min & max are valid positive numbers
  if (min > 0 && max > 0 && min !== max) return `${formatPrice(min)} - ${formatPrice(max)}`;

  // If only min is valid
  if (min > 0) return formatPrice(min);

  return "Price on Request";
}, [item?.min_price, item?.max_price, item?.price]);

  const [status, setStatus] = useState(item.isOpen ? "open" : "close");


const handleStatusChange = (value) => {
  const isOpen = value === "open";
    setStatus(value);
  fnHiringStatus(isOpen).then(() => {
    if (props.refreshJobs) props.refreshJobs(); // fetch latest jobs
  });
};


  const images =
    Array.isArray(item.images) && item.images.length > 0
      ? item.images[0] // 👈 first image
      : "https://placehold.co/200x200?text=No+Image";




  return (
    <Card className="flex flex-col md:flex-row overflow-hidden shadow-md hover:shadow-xl transition duration-300 mb-6 relative">
      {/* Image Carousel */}
      <div className="relative w-full md:w-[40%] md:h-[250px]">
        <div
          className="relative w-full overflow-hidden rounded-md group"
          ref={emblaRef}
        >
          <div className="flex h-[200px] sm:h-[250px] md:h-[270px] w-full">
       
              <div  className="flex-shrink-0 w-full h-full">
                <img
                  src={images}
                  alt={`Property Image`}
                  className="w-full h-full object-cover"
                />
              </div>
       
          </div>

          <button
            type="button"
            aria-label="Previous Slide"
            className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-full z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={scrollPrev}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next Slide"
            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-full z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={scrollNext}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="absolute top-2 left-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-1 z-10">
          <MdVerified size={14} /> RERA VERIFIED
        </div>
      </div>

      {/* Right Side Content */}
      <div className="flex-1 p-4 flex flex-col justify-between">
    <CardHeader className="p-0 space-y-1">
  <div className="flex justify-between items-start">
    {/* Left side: Title + Description */}
    <div className="flex-1">
      <CardTitle className="text-base sm:text-lg md:text-xl font-semibold truncate sm:whitespace-normal">
        {item.title}
      </CardTitle>

      <CardDescription className="!hidden md:!block text-xs sm:text-sm text-gray-600 line-clamp-2">
        In {item.locality || "No description provided."}, {item.city}
      </CardDescription>
    </div>

    {/* Right side: Created At */}
<p className="text-base text-gray-600 ml-2 shrink-0">
  <span className="font-semibold text-gray-800">Posted on:</span>{" "}
  {new Date(item.created_at).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })}
</p>

  </div>

  {/* Price section below */}
  <div className="flex flex-col sm:flex-col items-start w-full mt-2">
    <div className="flex flex-wrap sm:block items-baseline gap-x-2">
      <p className="text-green-700 text-base sm:text-xl font-bold">
        {(item.is_citytopproject || item.is_featuredproject)
          ? `${priceDisplay} onwards`
          : priceDisplay}
      </p>
    </div>
  </div>
</CardHeader>


        {/* Plot Details */}
         {item.is_citytopproject || item.is_featuredproject ? (
  // Show something else
  <div className="hidden md:flex bg-gray-100 p-3 px-6 rounded-lg mt-2 gap-4 justify-between w-full text-sm">
    {[
      {
        icon: <Ruler size={18} className="text-gray-500" />,
        label: "Sizes begin at",
        value: item.area_sqft ? `${item.area_sqft} sq.ft` : "N/A",
      },
      {
        icon: <MoveHorizontal size={18} className="text-gray-500" />,
        label: "Road Width",
        value: item.road_width ? `${item.road_width}` : "N/A",
      },
      {
        icon: <BadgeCheck size={18} className="text-gray-500" />,
        label: "Approved by",
        value: item.authority_body ? `${item.authority_body}` : "N/A",
      },

     
    ].map((item, i) => (
      <div
        key={i}
        className={`flex items-center gap-2 ${
          i > 0 ? "border-l border-gray-300 pl-4" : ""
        }`}
      >
        {item.icon}
        <div>
          <p className="text-gray-500 text-sm">{item.label}</p>
          <p className="font-semibold text-sm">{item.value}</p>
        </div>
      </div>
    ))}
  </div>
) : (
  // Default layout
  <div className="hidden md:flex bg-gray-100 p-3 px-6 rounded-lg mt-2 gap-4 justify-between w-full text-sm">
    {[
      {
        icon: <Ruler size={18} className="text-gray-500" />,
        label: "Plot Area",
        value: item.area_sqft ? `${item.area_sqft} sq.ft` : "N/A",
      },
      {
        icon: <MoveHorizontal size={18} className="text-gray-500" />,
        label: "Road Width",
        value: item.road_width ? `${item.road_width}` : "N/A",
      },
     {
        icon: <BadgeCheck size={18} className="text-gray-500" />,
        label: "Approved by",
        value: item.authority_body ? `${item.authority_body}` : "N/A",
      },
    ].map((item, i) => (
      <div
        key={i}
        className={`flex items-center gap-2 ${
          i > 0 ? "border-l border-gray-300 pl-4" : ""
        }`}
      >
        {item.icon}
        <div>
          <p className="text-gray-500 text-sm">{item.label}</p>
          <p className="font-semibold text-sm">{item.value}</p>
        </div>
      </div>
    ))}
  </div>
)}

        {/* Footer with Preview, ID, Status, Actions */}
        <div className="mt-4 flex flex-col md:flex-row md:justify-between md:items-center gap-2 border-t pt-4 text-sm">
          <div className="flex flex-wrap items-center gap-2 text-gray-700">
            <span className="text-gray-500">ID:</span>
            <span className="font-mono text-gray-800">{item.id}</span>

   {typeof item.application_count !== "undefined" && (
  <>
    <span className="text-gray-400">|</span>
    <span className="px-2 py-1 rounded-sm bg-blue-100 text-blue-700 text-xs font-semibold">
      {item.application_count}{" "}
      {item.application_count === 1 ? "Enquiry" : "Enquiries"}
    </span>
  </>
)}

            <span className="text-gray-400">|</span>



          </div>
<div className="flex items-center gap-2">
  <label htmlFor="verification-status" className="text-sm font-medium text-gray-700">
    Verification Status:
  </label>

  <Select onValueChange={handleStatusChange} value={status}>
    <SelectTrigger
      id="verification-status"
      className={`w-48 ${status === "open" ? "bg-green-600" : "bg-red-500"} text-white`}
    >
      <SelectValue
        placeholder={status === "open" ? "Verified" : "Rejected"}
      />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="open">Verified</SelectItem>
      <SelectItem value="close">Rejected</SelectItem>
    </SelectContent>
  </Select>
</div>



          <div  className="flex gap-2 justify-start md:justify-end flex-wrap mt-2 md:mt-0"  >
           
  {Array.isArray(item.verification_docs) && item.verification_docs.length > 0 ? (
  <div className="flex flex-col gap-2">
    {item.verification_docs.map((doc, idx) => (
      <a
        key={idx}
        href={doc}
        target="_blank"
        rel="noopener noreferrer"
        download
        className="inline-flex items-center gap-2 px-3 py-2 text-sm bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition"
      >
        <FaDownload /> View Verification Doc {idx + 1}
      </a>
    ))}
  </div>
) : (
  <div className="inline-flex items-center gap-2 px-3 py-2 text-sm bg-gray-300 text-gray-700 rounded-md shadow">
     No verification docs
  </div>
)}


<Button
  variant="outline"
  size="sm"
  className="flex items-center gap-1 rounded-lg border-gray-300 hover:bg-gray-100 transition"
  onClick={() =>
    navigate(`/properties/${item.id}-${slugify(item.title)}`)
  }
>
  <Eye className="h-4 w-4" />
  <span>Preview</span>
</Button>
        
          </div>
        </div>

      
      </div>
    </Card>
  );
};

const AdminPanel = () => {
  const [currentTab, setCurrentTab] = useState("all"); // hot | chunks | all

  const [allProperties, setAllProperties] = useState([]);


  // API calls
  const {
    loading: loadingHot,
    data: hotDeals,
    fn: fetchHotDeals,
  } = useFetch(getHotDeals);

  const {
    loading: loadingChunks,
    data: chunks,
    fn: fetchChunks,
  } = useFetch(getBigchunks);

  const {
    loading: loadingJobs,
    data: jobs,
    fn: fetchJobs,
  } = useFetch(getProperties);

  useEffect(() => {
    fetchHotDeals();
    fetchChunks();
    fetchJobs();
  }, []);

  useEffect(() => {
  Promise.all([fetchHotDeals(), fetchChunks(), fetchJobs()]).then(([hot, chunks, jobs]) => {
    setAllProperties({
      hotDeals: hot || [],
      chunks: chunks || [],
      jobs: jobs || [],
    });
  });
}, []);


  return (
 <div className="mb-6 mt-20 px-3 max-w-screen-xl mx-auto scroll-smooth min-h-[36rem]">
  {/* Top Bar with Tabs */}
  <div className="bg-white shadow-md rounded-lg p-4 flex flex-col sm:flex-row justify-between items-center gap-3 mb-8">
    <h1 className="text-xl font-bold">Admin Panel</h1>

    <div className="flex flex-wrap justify-center sm:justify-end gap-3">

      
      <button
        onClick={() => setCurrentTab("all")}
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
          currentTab === "all"
            ? "bg-indigo-500 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        <FaList /> All Properties
      </button>

      <button
        onClick={() => setCurrentTab("hot")}
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
          currentTab === "hot"
            ? "bg-indigo-500 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        <FaFire /> Hot Deals
      </button>

      <button
        onClick={() => setCurrentTab("chunks")}
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
          currentTab === "chunks"
            ? "bg-indigo-500 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        <FaStar /> Big Chunks
      </button>



<Link to="/admin-projectpost">
          <button
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full transition "
      >
        <FaPlus /> Add Projects
      </button>

      </Link>
    </div>
  </div>

  {/* Sections */}
  <div>
    {currentTab === "hot" && (
      <div>
        <h2 className="text-xl font-semibold mb-4">🔥 Hot Deals</h2>
        {loadingHot ? (
          <BarLoader width={"100%"} color="#36d7b7" />
        ) : hotDeals?.length > 0 ? (
          <div className="flex flex-col gap-4">
            {hotDeals.map((deal) => (
              <ProjectCard key={deal.id} item={deal} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No hot deals found.</p>
        )}
      </div>
    )}

    {currentTab === "chunks" && (
      <div>
        <h2 className="text-xl font-semibold mb-4">🏗️ Big Chunks</h2>
        {loadingChunks ? (
          <BarLoader width={"100%"} color="#36d7b7" />
        ) : chunks?.length > 0 ? (
          <div className="flex flex-col gap-4">
            {chunks.map((chunk) => (
              <ProjectCard key={chunk.id} item={chunk} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No big chunks found.</p>
        )}
      </div>
    )}

    {currentTab === "all" && (
      <div>
        <h2 className="text-xl font-semibold mb-4">📋 All Properties</h2>
        {loadingJobs ? (
          <BarLoader width={"100%"} color="#36d7b7" />
        ) : jobs?.length > 0 ? (
          <div className="flex flex-col gap-4">
            {jobs.map((job) => (
              <ProjectCard key={job.id} item={job} refreshJobs={fetchJobs} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No projects found.</p>
        )}
      </div>
    )}
  </div>
</div>

  );
};

export default AdminPanel;





