import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { BarLoader } from "react-spinners";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button"; // if you’re using shadcn/ui
import { Transition } from "@headlessui/react"; // if available
import { ArrowUpDown, Sun, Tag } from "lucide-react";
import {
  FaHome,
  FaToriiGate,
  FaCheckCircle,
  FaBorderStyle,
  FaCalendarAlt,
  FaCity,
  FaBus,
  FaSchool,
  FaBuilding,
  FaRoad,
} from "react-icons/fa";
import {
  Bookmark,
  LayoutGrid,
  MapPin,
  MoveHorizontal,
  Ruler,
} from "lucide-react";
import useFetch from "@/hooks/use-fetch";
import { getSingleProperty } from "@/apis/api_job";
import { FaCompass} from "react-icons/fa6";
import { ApplyJobDrawer } from "@/components/ui/apply-job";
import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import useSavedJobs from "@/hooks/useSavedJobs";
import {
  MdLocalHospital,
  MdSchool,
  MdLocalGroceryStore,
  MdLocalMall,
  MdDirectionsBus,
  MdTempleHindu,
  MdOutlineDirectionsCar,
  MdRealEstateAgent,
  MdVerified,
  MdOutlineApartment,
} from "react-icons/md";
import { FaUniversity, FaTrain } from "react-icons/fa";
import { RiBankFill } from "react-icons/ri";
import { FaRegBuilding } from "react-icons/fa";
import { BiBuildingHouse } from "react-icons/bi";

import {
  FaDumbbell,
  FaSwimmingPool,
  FaFutbol,
  FaTree,
  FaShoppingCart,
  FaParking,
  FaVideo,
  FaBolt,
  FaTint,
  FaLock,
  FaWifi,
  FaRecycle,
  FaChild,
  FaChair,
  FaDoorOpen,
  FaUsers,
} from "react-icons/fa";
import PropertyMap from "@/components/PropertyMap";

const iconMap = {
  Hospital: <MdLocalHospital className="text-red-500 w-5 h-5" />,
  School: <MdSchool className="text-indigo-500 w-5 h-5" />,
  Market: <MdLocalGroceryStore className="text-green-600 w-5 h-5" />,
  Mall: <MdLocalMall className="text-pink-500 w-5 h-5" />,
  University: <FaUniversity className="text-blue-500 w-5 h-5" />,
  "Bank/ATM": <RiBankFill className="text-blue-600 w-5 h-5" />,
  "Bus Stand": <MdDirectionsBus className="text-yellow-500 w-5 h-5" />,
  Temple: <MdTempleHindu className="text-orange-600 w-5 h-5" />,
  Railway: <FaTrain className="text-purple-600 w-5 h-5" />,
  Highway: <MdOutlineDirectionsCar className="text-gray-800 w-5 h-5" />,

  Building: <FaRegBuilding className="text-gray-600 w-5 h-5" />,
  House: <BiBuildingHouse className="text-emerald-500 w-5 h-5" />,

  default: <MdOutlineApartment className="text-teal-600 w-5 h-5" />,
};

const iconMapAmenity = {
  Gym: <FaDumbbell className="text-red-500 w-5 h-5" />,
  "Swimming Pool": <FaSwimmingPool className="text-blue-400 w-5 h-5" />,
  "Sports Area": <FaFutbol className="text-green-500 w-5 h-5" />,
  Park: <FaTree className="text-green-600 w-5 h-5" />,
  Clubhouse: <FaBuilding className="text-gray-700 w-5 h-5" />,
  "Shopping Zone": <FaShoppingCart className="text-pink-500 w-5 h-5" />,
  Parking: <FaParking className="text-indigo-500 w-5 h-5" />,
  "CCTV Surveillance": <FaVideo className="text-yellow-500 w-5 h-5" />,
  "Power Backup": <FaBolt className="text-orange-500 w-5 h-5" />,
  "24x7 Water Supply": <FaTint className="text-blue-500 w-5 h-5" />,
  "Gated Security": <FaLock className="text-red-500 w-5 h-5" />,
  "Wi-Fi Zone": <FaWifi className="text-purple-500 w-5 h-5" />,
  "Waste Management": <FaRecycle className="text-green-700 w-5 h-5" />,
  "Kids Play Area": <FaChild className="text-yellow-600 w-5 h-5" />,
  "Seating Area": <FaChair className="text-gray-600 w-5 h-5" />,
  "Entrance Gate": <FaDoorOpen className="text-blue-700 w-5 h-5" />,
  "Community Hall": <FaUsers className="text-emerald-600 w-5 h-5" />,
  default: <FaBuilding className="text-teal-600 w-5 h-5" />,
};

const getOptimizedUrl = (url) => {

  // Empty URL
  if (
    !url ||
    typeof url !== "string"
  ) {
    return "";
  }

  try {

    // Already Cloudinary
    if (url.includes("res.cloudinary.com")) {
      return url;
    }

    // Supabase / external image
    return `https://res.cloudinary.com/dz6qkksvj/image/fetch/f_auto,q_auto,w_1400/${encodeURIComponent(
      url
    )}`;

  } catch (err) {

    console.error("Image optimization failed:", err);

    return "";
  }
};

const JobPage = () => {
  const { slug } = useParams();

 const propertyId = useMemo(() => {
  if (!slug) return null;

  const id = Number(slug.split("-").pop());

  return Number.isFinite(id) ? id : null;
}, [slug]); // e.g., "123" from "123-beautiful-plot"
  const { isLoaded, user } = useUser();
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [showPhone, setShowPhone] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  // const [selectedPlotIndex, setSelectedPlotIndex] = useState(0);
  const [unit, setUnit] = useState("sqyd"); // default selected unit
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [isPlanOpen, setIsPlanOpen] = useState(false);

  const {
    loading: loadingJob,
    data: job,
    fn: fnJob,
  } = useFetch(getSingleProperty, { job_id: propertyId });


  const [loadedImages, setLoadedImages] = useState({});

  const facings = [
    "North",
    "South",
    "East",
    "West",
    "North-East",
    "North-West",
    "South-East",
    "South-West",
  ];
  const roadWidths = [20, 30, 40, 60]; // in feet

  const plotss = Array.from({ length: 36 }, (_, idx) => {
    const basePrice = Math.floor(Math.random() * 2000000) + 500000; // random base price
    const plc = Math.floor(basePrice * 0.1); // 10% extra as PLC
    const totalPrice = basePrice + plc; // total price including PLC

    return {
      id: idx + 1,
      name: `Plot ${idx + 1}`,
      area: Math.floor(Math.random() * 1500) + 800, // random sqft
      location: `Block-${Math.ceil((idx + 1) / 6)}`, // dummy block label
      basePrice,
      totalPrice,
      booked: Math.random() > 0.7, // ~30% booked
      openSides: Math.floor(Math.random() * 4) + 1, // 1 to 4 sides open
      facing: facings[Math.floor(Math.random() * facings.length)], // random facing
      roadWidth: `${
        roadWidths[Math.floor(Math.random() * roadWidths.length)]
      } ft`, // random road width
      plc,
    };
  });

const images = useMemo(() => {

  // Array Images
  if (Array.isArray(job?.images)) {

    const validImages = job.images.filter(
      (img) =>
        img &&
        typeof img === "string" &&
        img.trim() !== ""
    );

    return validImages.length > 0
      ? validImages.map(getOptimizedUrl)
      : [];
  }

  // Single Image
  if (
    job?.images &&
    typeof job.images === "string"
  ) {
    return [getOptimizedUrl(job.images)];
  }

  // No images
  return [];

}, [job?.images]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsImageModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isLoaded) fnJob();
  }, [isLoaded]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const getNearbyIcon = (item) => {
    const lowerItem = item.toLowerCase();

    if (lowerItem.includes("hospital")) return iconMap.Hospital;
    if (lowerItem.includes("school")) return iconMap.School;
    if (lowerItem.includes("market")) return iconMap.Market;
    if (lowerItem.includes("mall")) return iconMap.Mall;
    if (lowerItem.includes("university")) return iconMap.University;
    if (lowerItem.includes("bank") || lowerItem.includes("atm"))
      return iconMap["Bank/ATM"];
    if (lowerItem.includes("bus")) return iconMap["Bus Stand"];
    if (lowerItem.includes("temple")) return iconMap.Temple;
    if (lowerItem.includes("railway")) return iconMap.Railway;
    if (lowerItem.includes("highway")) return iconMap.Highway;
    if (lowerItem.includes("building")) return iconMap.Building;
    if (lowerItem.includes("house")) return iconMap.House;

    return iconMap.default;
  };

  const getAmenitiesIcon = (item) => {
    const lowerItem = item.toLowerCase();

    if (lowerItem.includes("gym")) return iconMapAmenity.Gym;
    if (lowerItem.includes("swimming pool"))
      return iconMapAmenity["Swimming Pool"];
    if (lowerItem.includes("sports area")) return iconMapAmenity["Sports Area"];
    if (lowerItem.includes("clubhouse")) return iconMapAmenity.Clubhouse;
    if (lowerItem.includes("shopping zone"))
      return iconMapAmenity["Shopping Zone"];
    if (lowerItem.includes("parking")) return iconMapAmenity.Parking;
    if (lowerItem.includes("park")) return iconMapAmenity.Park;
    if (lowerItem.includes("cctv surveillance"))
      return iconMapAmenity["CCTV Surveillance"];
    if (lowerItem.includes("power backup"))
      return iconMapAmenity["Power Backup"];
    if (lowerItem.includes("24x7 water supply"))
      return iconMapAmenity["24x7 Water Supply"];
    if (lowerItem.includes("gated security"))
      return iconMapAmenity["Gated Security"];
    if (lowerItem.includes("wi-fi zone")) return iconMapAmenity.House;
    if (lowerItem.includes("waste management"))
      return iconMapAmenity["Wi-Fi Zone"];
    if (lowerItem.includes("kids play area"))
      return iconMapAmenity["Kids Play Area"];
    if (lowerItem.includes("seating area"))
      return iconMapAmenity["Seating Area"];
    if (lowerItem.includes("community hall"))
      return iconMapAmenity["Community Hall"];
    if (lowerItem.includes("entrance gate"))
      return iconMapAmenity["Entrance Gate"];

    return iconMap.default;
  };

const convertArea = (area, unit) => {
  const sqft = Number(area);

  switch (unit) {
    case "sqyd":
      return Math.round(sqft / 9);

    case "sqm":
      return Number((sqft * 0.092903).toFixed(2));

    default:
      return sqft.toLocaleString();
  }
};

  const areaValue = useMemo(() => {
    const rawSqft = job?.area_sqft;
    if (!rawSqft) return "N/A";
    return convertArea(rawSqft, unit);
  }, [job?.area_sqft, unit]);

  const isValidPrice =
    typeof job?.price === "number" && !Number.isNaN(job.price) && job.price > 0;

  const isValidArea =
    typeof job?.area_sqft === "number" &&
    !Number.isNaN(job.area_sqft) &&
    job.area_sqft > 0;

  const downloadFile = async (url, filename) => {
    try {
      const response = await fetch(url, { mode: "cors" }); // Allow cross-origin fetch
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename || "file";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(link.href); // Free memory
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  const parseAmount = (value) => {
  if (!value) return 0;

  const cleaned = String(value)
    .replace(/₹/g, "")
    .replace(/,/g, "")
    .trim();

  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
};


const formatPrice = (price) => {
  const num = parseAmount(price);
  if (!num || num <= 0) return null;

  if (num >= 1e7) return `₹ ${(num / 1e7).toFixed(2)} Cr`;
  if (num >= 1e5) return `₹ ${(num / 1e5).toFixed(2)} Lac`;
  return `₹ ${num.toLocaleString("en-IN")}`;
};


 const priceDisplay = useMemo(() => {
  const minRaw = job?.min_price ?? job?.price;
  const maxRaw = job?.max_price;

  const min = parseAmount(minRaw);
  const max = parseAmount(maxRaw);

  // ✅ Both valid and different
  if (min > 0 && max > 0 && min !== max) {
    return `${formatPrice(min)} - ${formatPrice(max)}`;
  }

  // ✅ Only min valid
  if (min > 0) return formatPrice(min);

  return "Price on Request";
}, [job?.min_price, job?.max_price, job?.price]);


  const { saved, toggleSave, loading } = useSavedJobs(job?.id);
  // Combine base job and site plan plots
  const plots = [
    {
      area: job?.area_sqft,
      price: job?.price,
      isBase: true, // optional flag if you want to style differently
    },
    ...(job?.site_plan_data || []),
  ];

  // if (loadingJob) {
  //   return <BarLoader className="mb-4" width="100%" color="#36d7b7" />;
  // }

  const handleToggleSave = useCallback(
    async (e) => {
      e.stopPropagation();
      await toggleSave();
    },
    [toggleSave]
  );

  const [areaUnit, setAreaUnit] = useState("sqyd");

  const formatArea = (area) => {
  const sqft = Number(area);

  if (areaUnit === "sqyd") {
    return `${(sqft / 9).toFixed(2)} sq. yd.`;
  }

  return `${sqft.toLocaleString()} sq. ft.`;
};

  return (
    <div className="w-full bg-slate-50 mt-18 ">
      <div className="md:hidden w-full bg-white">
  
        {/* IMAGE CAROUSEL */}
    <div
  className="relative w-full overflow-hidden rounded-b-lg mt-16"
  ref={emblaRef}
>
  <div className="flex w-full">
{images?.map((src, index) => (
  <div
    key={src}
    className="
      flex-shrink-0 w-full
      relative overflow-hidden
      rounded-md
      bg-gray-100
      group
    "
  >

{/* Premium Loader Background */}
<div
  className="
    absolute inset-0
    flex flex-col items-center justify-center
    overflow-hidden
    bg-gradient-to-br
    from-[#f8f8f8]
    via-[#ececec]
    to-[#f5f5f5]
    z-0
  "
>

  {/* Animated Glow */}
  <div
    className="
      absolute
      w-40 h-40
      rounded-full
      bg-black/5
      blur-3xl
      animate-pulse
    "
  />

  {/* Spinner Ring */}
  <div className="relative flex items-center justify-center">

    {/* Outer Ring */}
    <div
      className="
        w-14 h-14
        rounded-full
        border-[3px]
        border-gray-300/60
      "
    />

    {/* Animated Ring */}
    <div
      className="
        absolute
        w-14 h-14
        rounded-full
        border-[3px]
        border-transparent
        border-t-black
        border-r-black/70
        animate-spin
      "
    />

  </div>

  {/* Loading Text */}
  <div className="mt-5 flex flex-col items-center">

    <p className="text-sm font-semibold text-gray-700 tracking-wide">
      Loading Images
    </p>

    <p className="text-xs text-gray-500 mt-1">
      Please wait a moment...
    </p>

  </div>

</div>

    {/* Main Image */}
    <img
      src={src}
      alt={`Property Image ${index + 1}`}
      loading="eager"
      decoding="async"
      fetchpriority={index === 0 ? "high" : "auto"}
      width="1400"
      height="900"
      onClick={() => {
        setSelectedImageIndex(index);
        setIsImageModalOpen(true);
      }}
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
      className="
        relative z-10
        w-full
        h-64 md:h-[31.5rem]
        object-cover
        rounded-md
        cursor-pointer
        transition-transform duration-700 ease-out
        group-hover:scale-[1.02]
      "
      style={{
        contentVisibility: "auto",
      }}
    />

    {/* Hover Overlay */}
    <div
      className="
        absolute inset-0
        bg-black/0
        group-hover:bg-black/5
        transition-all duration-500
        pointer-events-none
        z-20
      "
    />

  </div>
))}
  </div>

  {/* ✅ FIXED BUTTONS */}
  <div className="absolute top-3 right-3 flex items-center gap-2 z-[9999]">

{!isImageModalOpen &&(
 <button
  onClick={handleToggleSave}
  disabled={loading}
  className={`rounded-full px-3 py-2 text-xs font-semibold shadow-lg transition active:scale-95 disabled:opacity-60
    ${saved ? "bg-green-600 text-white" : "bg-white text-green-700 border border-green-600 hover:bg-green-600 hover:text-white"}
  `}
  style={{ pointerEvents: "auto" }}
>
  {saved ? "Shortlisted" : "Shortlist"}
</button>
)}
  </div>

  {/* Tap Indicator */}
{!isImageModalOpen && (
  <div
    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-200 bg-opacity-70 text-gray-900 text-xs px-4 py-1 rounded z-[9999] cursor-pointer"
    onClick={() => {
      setSelectedImageIndex(0);
      setIsImageModalOpen(true);
    }}
  >
    Tap to see all images
  </div>
)}


</div>


        {/* TITLE & LOCATION */}
        <div className="px-4 pt-4">
          <h1 className="text-lg font-semibold text-gray-900 leading-tight">
            {job?.title || "Property Title"}
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            {job?.locality
  ? job.locality
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  : "Property Location"}
          </p>
      

        {/* PRICE */}

        <div className="text-xl md:text-2xl text-green-700 font-semibold">
          
         <>
  {priceDisplay}
  {job?.is_project && priceDisplay !== "Price on Request" && " onwards"}
</>

      

       <p className="text-sm text-gray-600 mt-1">
  {isValidPrice && isValidArea
    ? (() => {
        const baseRate = job.price / job.area_sqft;

        const convertedRate =
          unit === "sqyd"
            ? baseRate * 9
            : unit === "sqm"
            ? baseRate * 10.7639
            : baseRate;

        const unitLabel =
          unit === "sqyd"
            ? "sq.yd."
            : unit === "sqm"
            ? "sq.m."
            : "sq.ft.";

        return `Avg. Rate: ₹ ${Math.round(convertedRate).toLocaleString(
          "en-IN"
        )} per ${unitLabel}`;
      })()
    : "Avg. Rate: On Request"}
</p>
        </div>
          </div>

        {/* ABOUT PROPERTY */}
        <div className="px-4 pt-2">
          <h3 className="font-semibold text-gray-900 text-base mb-2">
            {" "}
            {job?.is_project || job?.is_project
              ? `About ${job?.title || "Project"}`
              : "About Property"}
          </h3>
          <p className="text-gray-600 text-sm">
            {job?.plot_desc || "No description provided."}
          </p>
        </div>
        <div className="px-4 pt-2">
          <>
            {job?.is_project || job?.is_project ? (
              <div className="w-full grid grid-cols-2 md:flex bg-gray-100 p-4 rounded-md mt-5 text-sm gap-6 md:gap-0 md:justify-between">
                <div className="flex-1">
                  <FeatureIcon
                    label="Size starts at"
                    icon={<Ruler size={18} className="mr-1" />}
                    value={
                      <span className="flex items-center gap-1">
                        {areaValue}
                        <select
                          value={unit}
                          onChange={(e) => setUnit(e.target.value)}
                          className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
                          style={{ border: "none", background: "transparent" }}
                        >
                          <option value="sqft">sq.ft</option>
                          <option value="sqyd">sq.yd</option>
                          <option value="sqm">sq.m</option>
                        </select>
                        <span className="-ml-4 pointer-events-none text-indigo-600  text-xs">
                          ▼
                        </span>
                      </span>
                    }
                  />
                </div>
                

                <div className="flex-1 border-l border-gray-300 pl-1 ml-2">
                  <FeatureIcon
                    icon={<LayoutGrid size={18} className="mr-1" />}
                    label="Project Size"
                    value={
                      <span className="flex items-center gap-1">
                        {job?.project_size
                          ? convertArea(job.project_size, unit)
                          : "N/A"}

                        {job?.project_size && (
                          <>
                            <select
                              value={unit}
                              onChange={(e) => setUnit(e.target.value)}
                              className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
                              style={{
                                border: "none",
                                background: "transparent",
                              }}
                            >
                              <option value="sqft">sq.ft</option>
                              <option value="sqyd">sq.yd</option>
                              <option value="sqm">sq.m</option>
                            </select>
                            <span className="-ml-4 pointer-events-none text-indigo-600 text-xs">
                              ▼
                            </span>
                          </>
                        )}
                      </span>
                    }
                  />
                </div>

                <div className="flex-1 md:border-l border-gray-300 md:pl-4">
                  <FeatureIcon
                    label="No. of Plots"
                    value={job?.no_ofplots || "N/A"}
                    icon={<LayoutGrid size={18} className="mr-1" />}
                  />
                </div>

                <div className="flex-1 md:border-l border-gray-300 md:pl-4">
                  <FeatureIcon
                    icon={<FaRoad size={18} className="mr-1" />}
                    label="Road Width"
                    value={`${job?.road_width || "N/A"}`}
                  />
                </div>
              </div>
            ) : (
              <div className="w-full grid grid-cols-2 md:flex bg-gray-100 p-4 rounded-md mt-5 text-sm gap-4 md:gap-0 md:justify-between">
                <div className="flex-1">
                  <FeatureIcon
                    label="Plot area"
                    icon={<Ruler size={18} className="mr-1" />}
                    value={
                      <span className="flex items-center gap-1">
                        {areaValue}
                        <select
                          value={unit}
                          onChange={(e) => setUnit(e.target.value)}
                          className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
                          style={{ border: "none", background: "transparent" }}
                        >
                          <option value="sqft">sq.ft</option>
                          <option value="sqyd">sq.yd</option>
                          <option value="sqm">sq.m</option>
                        </select>
                        <span className="-ml-4 pointer-events-none text-indigo-600  text-xs">
                          ▼
                        </span>
                      </span>
                    }
                  />
                </div>

                <div className="flex-1 md:border-l border-gray-300 md:pl-4">
                  <FeatureIcon
                    label="Road Width"
                    value={`${job?.road_width || "N/A"}`}
                    icon={<FaRoad size={18} />}
                  />
                </div>

                <div className="flex-1 md:border-l border-gray-300 md:pl-4">
                  <FeatureIcon
                    label="Open Sides"
                    value={job?.open_sides || "N/A"}
                    icon={<LayoutGrid size={18} />}
                  />
                </div>

                <div className="flex-1 md:border-l border-gray-300 md:pl-4">
                  <FeatureIcon
                    icon={<LayoutGrid size={18} className="mr-2" />}
                    label="Floors Allowed"
                    value={job?.open_sides || "N/A"}
                  />
                </div>
              </div>
            )}
          </>
        </div>

        {/* Property Details */}
        <div className="px-4 pt-2">
          <div className="bg-gray-100 p-6 rounded-md mt-6 text-sm md:text-base">
            {job?.is_project || job?.is_project ? (
              <>
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4 pb-4 text-gray-800 border-b border-gray-300 mb-6">
                  <PropertyIcon
                    icon={<FaCity className="text-purple-500 mr-2" />}
                    label="Project Title"
                    value={job?.plot_type || "Urban"}
                  />
                  <PropertyIcon
                    icon={<FaCheckCircle className="text-indigo-500 mr-2" />}
                    label="Approved by"
                    value={job?.authority_body || "N/A"}
                  />
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-300 mb-6">
                  <PropertyIcon
                    icon={<FaBus className="text-red-500 mr-2" />}
                    label="Ownership Type"
                    value={job?.plot_ownership || "N/A"}
                  />
                  <PropertyIcon
                    icon={<FaToriiGate className="text-green-600 mr-2" />}
                    label="Gated Society"
                    value={job?.is_gated ? "Yes" : "No"}
                  />
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-2 gap-4">
                  <PropertyIcon
                    icon={<FaSchool className="text-orange-500 mr-2" />}
                    label="Amenities"
                    value="Yes"
                  />
                  <PropertyIcon
                    icon={<MdRealEstateAgent className="text-pink-500 mr-2" />}
                    label="Possession Status"
                    value={job?.possesion_status || "N/A"}
                  />
                </div>
              </>
            ) : (
              <>
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-300 mb-6">
                  <PropertyIcon
                    icon={<FaHome className="text-blue-500 mr-2" />}
                    label="Property Ownership"
                    value="Freehold"
                  />
                  <PropertyIcon
                    icon={<FaToriiGate className="text-green-600 mr-2" />}
                    label="Gated Community"
                    value={job?.is_gated ? "Yes" : "No"}
                  />
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-300 mb-6">
                  <PropertyIcon
                    icon={<FaCalendarAlt className="text-red-500 mr-2" />}
                    label="Possession"
                    value={job?.possession_status || "N/A"}
                  />
                  <PropertyIcon
                    icon={<FaCheckCircle className="text-indigo-500 mr-2" />}
                    label="Approved by"
                    value={job?.authority_body || "N/A"}
                  />
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-2 gap-4">
                  <PropertyIcon
                    icon={<FaBorderStyle className="text-orange-500 mr-2" />}
                    label="Boundary Wall"
                    value={
                      job?.boundary_wall != null
                        ? job.boundary_wall
                          ? "Yes"
                          : "No"
                        : "N/A"
                    }
                  />

                  <PropertyIcon
                    icon={<FaCompass className="text-pink-500 mr-2" />}
                    label="Plot Facing"
                    value={job?.plot_facing || "N/A"}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* SELLER INFO */}
        <div className="px-6 pt-6 pb-6">
          <h3 className="font-semibold text-gray-900 text-lg mb-2">
            Seller Information
          </h3>
          <div className="flex items-center gap-4">
                     {job?.user_image ? (
  <img
    src={job.user_image}
    alt="Seller Profile"
    className="w-24 h-24 rounded-full object-contain border-2 border-gray-300"
  />
) : (
  <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-semibold border-2 border-gray-300">
    {job?.user_name?.charAt(0)?.toUpperCase() || "U"}
  </div>
)}
            <div className="flex-1">
              <p className="font-bold text-gray-900">
                {job?.user_name || "Seller Name"}
              </p>
              <p className="text-gray-500 text-sm">
                {job?.posted_by || "Owner"}
              </p>
              <button
                className="text-indigo-600 border border-indigo-600 px-3 py-1 rounded mt-2 text-xs"
                onClick={() => setShowPhone(true)}
              >
                Show Phone Number
              </button>
            </div>
          </div>

          <button className="mt-4 w-full  text-white py-2 rounded text-sm">
            {user?.id !== job?.user_id && (
              <ApplyJobDrawer
                job={job}
                user={user}
                fetchJob={fnJob}
                applied={
                  !!job?.applications?.find(
                    (ap) => ap.candidate_id === user?.id
                  )
                }
                onSuccess={() => {
                  console.log("success");
                }}
              />
            )}
          </button>
        </div>
      </div>

      <div className="hidden md:block mt-14 mb-4 pt-2 lg:pb-2 w-full gap-10 pr-18">
        <div className="flex flex-col md:flex-row px-2 gap-4">
          {/* Left Section: Carousel */}
          <div className="md:w-1/2 h-full p-4">
            <div
              className="relative w-full overflow-hidden rounded-md"
              ref={emblaRef}
            >
              {/* BADGES */}

              {/* Carousel slides */}
              <div className="flex w-full">
{images?.map((src, index) => (
  <div
    key={src}
    className="
      flex-shrink-0 w-full
      relative overflow-hidden
      rounded-md
      bg-gray-100
      group
    "
  >

    {/* Loader Background */}
{/* Premium Loader Background */}
<div
  className="
    absolute inset-0
    flex flex-col items-center justify-center
    overflow-hidden
    bg-gradient-to-br
    from-[#f8f8f8]
    via-[#ececec]
    to-[#f5f5f5]
    z-0
  "
>

  {/* Animated Glow */}
  <div
    className="
      absolute
      w-40 h-40
      rounded-full
      bg-black/5
      blur-3xl
      animate-pulse
    "
  />

  {/* Spinner Ring */}
  <div className="relative flex items-center justify-center">

    {/* Outer Ring */}
    <div
      className="
        w-14 h-14
        rounded-full
        border-[3px]
        border-gray-300/60
      "
    />

    {/* Animated Ring */}
    <div
      className="
        absolute
        w-14 h-14
        rounded-full
        border-[3px]
        border-transparent
        border-t-black
        border-r-black/70
        animate-spin
      "
    />

  </div>

  {/* Loading Text */}
  <div className="mt-5 flex flex-col items-center">

    <p className="text-sm font-semibold text-gray-700 tracking-wide">
      Loading Images
    </p>

    <p className="text-xs text-gray-500 mt-1">
      Please wait a moment...
    </p>

  </div>

</div>

    {/* Main Image */}
    <img
      src={src}
      alt={`Property Image ${index + 1}`}
      loading="eager"
      decoding="async"
      fetchpriority={index === 0 ? "high" : "auto"}
      width="1400"
      height="900"
      onClick={() => {
        setSelectedImageIndex(index);
        setIsImageModalOpen(true);
      }}
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
      className="
        relative z-10
        w-full
        h-64 md:h-[31.5rem]
        object-cover
        rounded-md
        cursor-pointer
        transition-transform duration-700 ease-out
        group-hover:scale-[1.02]
      "
      style={{
        contentVisibility: "auto",
      }}
    />

    {/* Hover Overlay */}
    <div
      className="
        absolute inset-0
        bg-black/0
        group-hover:bg-black/5
        transition-all duration-500
        pointer-events-none
        z-20
      "
    />

  </div>
))}
              </div>

              {/* Navigation arrows */}
              <button
                type="button"
                aria-label="Previous Slide"
                className="absolute top-1/2 left-2 transform -translate-y-1/2 
             bg-gray-800 bg-opacity-50 hover:bg-opacity-80 
             text-white p-2 rounded-full z-999"
                onClick={(e) => {
                  e.stopPropagation(); // Only if badges overlap & are clickable
                  scrollPrev();
                }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next Slide"
                className="absolute top-1/2 z-999 right-2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-full "
                onClick={(e) => {
                  e.stopPropagation(); // Only if badges overlap & are clickable
                  scrollNext();
                }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <div className="absolute top-3 left-3 flex flex-wrap gap-2 z-20 pointer-events-none w-full">
                {job?.is_hotdeal && (
                  <div className="absolute top-2 left-2 bg-red-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-2 ml-2">
                    <MdVerified size={14} /> HOT DEAL
                  </div>
                )}

                {job?.is_featuredproject && (
                  <div className="absolute top-2 left-2 bg-red-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-2 ml-2">
                    <MdVerified size={14} /> FEATURED
                  </div>
                )}

                {job?.is_citytopproject && (
                  <div className="absolute top-2 left-2 bg-red-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-2 ml-2">
                    <MdVerified size={14} />
                    CITY TOP
                  </div>
                )}

                {/* Default: PlotPatta Verified */}
                {!job?.is_hotdeal &&
                  !job?.is_featuredproject &&
                  !job?.is_citytopproject && (
                    <div className="absolute top-2 left-2 bg-red-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-2 ml-2">
                      <MdVerified size={14} /> PLOTPATTA VERIFIED
                    </div>
                  )}
              </div>
            </div>
          </div>
          {/* Right Section */}
          <div className="sm:w-[50%] md:w-[45%] md:mt-2 md:pl-2 pt-4">
            <div className="space-y-3 md:space-y-2">
              {/* Title */}
              <h1 className="text-lg md:text-2xl font-bold text-gray-900 leading-tight">
                {job?.title}
              </h1>

              {/* Location & RERA */}
              <div className="text-sm md:text-base text-gray-600 flex flex-col md:flex-row md:items-center md:gap-6">
                <span className="flex items-center gap-2 font-semibold text-gray-900">
                  <MapPin className="w-5 h-5 text-gray-900" />
                  {job?.locality
  ?.split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ")}
                </span>
                <span className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  <span className="font-bold text-gray-900 ">
                    RERA ID:{" "}
                    <span className="text-gray-600">
                      {job?.rera_id || "N/A"}
                    </span>
                  </span>
                </span>
              </div>

              {/* Price */}
              <div className="text-xl md:text-2xl text-green-700 font-semibold">
                {job?.price > 0 && !Number.isNaN(Number(job.price))
                  ? priceDisplay
                  : "Price On Request"}

                {(job?.is_project || job?.is_project) &&
                  job?.price > 0 &&
                  " onwards"}

                {job?.price > 0 &&
job?.area_sqft > 0 &&
!Number.isNaN(Number(job.price)) &&
!Number.isNaN(Number(job.area_sqft)) ? (
  <p className="text-sm text-gray-600 mt-1">
    {(() => {
      const baseRate =
        Number(job.price) / Number(job.area_sqft);

      const convertedRate =
        unit === "sqyd"
          ? baseRate * 9
          : unit === "sqm"
          ? baseRate * 10.7639
          : baseRate;

      const unitLabel =
        unit === "sqyd"
          ? "sq.yd."
          : unit === "sqm"
          ? "sq.m."
          : "sq.ft.";

      return `Avg. Rate: ₹ ${Math.round(
        convertedRate
      ).toLocaleString("en-IN")} per ${unitLabel}`;
    })()}
  </p>
) : (
  <p className="text-sm text-gray-600 mt-1">
    Avg. Rate: On Request
  </p>
)}
              </div>
              {/* Buttons */}
              <div className="flex flex-col w-[90%] sm:flex-row gap-3 mt-4 md:mt-6">
                <ApplyJobDrawer
                  job={job}
                  user={user}
                  fetchJob={fnJob}
                  applied={
                    !!job?.applications?.find(
                      (ap) => ap.candidate_id === user?.id
                    )
                  }
                  onSuccess={() => {
                    console.log("success");
                  }}
                />

                <Button
                  onClick={handleToggleSave}
                  disabled={loading}
                  className={`flex items-center justify-center gap-2 px-5 py-[10px] rounded-md font-medium w-full shadow-sm transition-colors duration-200
    ${
      saved
        ? "bg-blue-500 text-white border border-blue-600 hover:bg-blue-700"
        : "bg-white text-gray-700 border border-gray-300 hover:bg-blue-500 hover:text-white hover:border-blue-500"
    }`}
                >
                  {saved ? (
                    <>
                      <Bookmark className="w-4 h-4 fill-current" />
                      Shortlisted
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" />
                      Shortlist
                    </>
                  )}
                </Button>

                {job?.is_project || job?.is_project ? (
                  <a
                    href={job?.google_maplink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-4 px-5 py-[6px] border border-gray-300 rounded-md font-medium text-gray-700 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-colors duration-200 w-full shadow-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MapPin
                      size={18}
                      className="text-blue-600 group-hover:text-white"
                    />
                    View on Map
                  </a>
                ) : (
                  <button
                    className="flex items-center justify-center gap-4 px-5 py-[6px] border border-gray-300 rounded-md font-medium text-gray-700 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-colors duration-200 w-full shadow-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(
                        `https://www.google.com/maps/search/?api=1&query=${job?.latitude},${job?.longitude}`,
                        "_blank"
                      );
                    }}
                  >
                    <MapPin
                      size={18}
                      className="text-blue-600 group-hover:text-white"
                    />
                    View on Map
                  </button>
                )}
              </div>
            </div>

            {/* Features Grid */}

            <>
              {job?.is_project || job?.is_projectt ? (
                // Render this block if iscity is true
                <>
                  <div className="w-full md:flex bg-gray-100 p-4 px-6 rounded-md mt-5 text-sm justify-between">
                    <div className="flex-1">
                      <FeatureIcon
                        label="Size starts at"
                        icon={<Ruler size={18} className="mr-1" />}
                        value={
                          <span className="flex items-center gap-1">
                            {areaValue}
                            <select
                              value={unit}
                              onChange={(e) => setUnit(e.target.value)}
                              className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
                              style={{
                                border: "none",
                                background: "transparent",
                              }}
                            >
                              <option value="sqft">sq.ft</option>
                              <option value="sqyd">sq.yd</option>
                              <option value="sqm">sq.m</option>
                            </select>
                            <span className="-ml-4 pointer-events-none text-indigo-600  text-xs">
                              ▼
                            </span>
                          </span>
                        }
                      />
                    </div>

                    <div className="flex-1 border-l border-gray-300 pl-4 ml-7">
                      <FeatureIcon
                        icon={<LayoutGrid size={18} className="mr-1" />}
                        label="Project Size"
                        value={
                          <span className="flex items-center gap-1">
                            {job?.project_size
                              ? convertArea(job.project_size, unit)
                              : "N/A"}

                            {job?.project_size && (
                              <>
                                <select
                                  value={unit}
                                  onChange={(e) => setUnit(e.target.value)}
                                  className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
                                  style={{
                                    border: "none",
                                    background: "transparent",
                                  }}
                                >
                                  <option value="sqft">sq.ft</option>
                                  <option value="sqyd">sq.yd</option>
                                  <option value="sqm">sq.m</option>
                                </select>
                                <span className="-ml-4 pointer-events-none text-indigo-600 text-xs">
                                  ▼
                                </span>
                              </>
                            )}
                          </span>
                        }
                      />
                    </div>
                    <div className="flex-1 border-l border-gray-300 pl-4 ml-7">
                      <FeatureIcon
                        label="No. of Plots"
                        value={job?.no_ofplots || "N/A"}
                        icon={<LayoutGrid size={18} className="mr-1" />}
                      />
                    </div>

                    <div className="hidden sm:flex-1 border-l border-gray-300 pl-4 ml-4">
                      <FeatureIcon
                        icon={<MoveHorizontal size={18} className="mr-1" />}
                        label="Road Width"
                        value={`${job?.road_width || "N/A"}`}
                      />
                    </div>
                  </div>
                </>
              ) : (
                // Default block if iscity is false
                <>
                  <div className="w-full md:flex bg-gray-100 p-4 rounded-md mt-5 text-sm justify-between">
                    <div className="flex-1">
                      <FeatureIcon
                        label="Plot Area"
                        icon={<Ruler size={18} className="mr-1" />}
                        value={
                          <span className="flex items-center gap-1">
                            {areaValue}
                            <select
                              value={unit}
                              onChange={(e) => setUnit(e.target.value)}
                              className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
                              style={{
                                border: "none",
                                background: "transparent",
                              }}
                            >
                              <option value="sqft">sq.ft</option>
                              <option value="sqyd">sq.yd</option>
                              <option value="sqm">sq.m</option>
                            </select>
                            <span className="-ml-4 pointer-events-none text-indigo-600  text-xs">
                              ▼
                            </span>
                          </span>
                        }
                      />
                    </div>
                    <div className="flex-1 border-l border-gray-300 pl-4 ml-4">
                      <FeatureIcon
                        label="Road Width"
                        value={`${job?.road_width || "N/A"}`}
                        icon={<FaRoad size={18} />}
                      />
                    </div>
                    <div className="flex-1 border-l border-gray-300 pl-4 ml-4">
                      <FeatureIcon
                        label="Open Sides"
                        value={job?.open_sides || "N/A"}
                        icon={<LayoutGrid size={18} />}
                      />
                    </div>

                    <div className="flex-1 border-l border-gray-300 pl-4 ml-4">
                      <FeatureIcon
                        icon={<LayoutGrid size={18} className="mr-2" />}
                        label="Dimensions"
                        value={
                          job?.plot_length && job?.plot_width
                            ? `${job?.plot_length} x ${job?.plot_width} ft`
                            : "N/A"
                        }
                      />
                    </div>
                  </div>
                </>
              )}
            </>

            {/* Property Details */}
            <div className="bg-gray-100 p-6 rounded-md mt-6 text-sm md:text-base">
              {job?.is_project || job?.is_project ? (
                // Render this block if iscity is true
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 text-gray-800 border-b border-gray-300 mb-6">
                    <PropertyIcon
                      icon={<FaCity className="text-purple-500 mr-2" />}
                      label="Project Title"
                      value={job?.plot_type || "Urban"}
                    />
                    <PropertyIcon
                      icon={<FaCheckCircle className="text-indigo-500 mr-2" />}
                      label="Approved by"
                      value={job?.authority_body || "N/A"}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-gray-300 mb-6">
                    <PropertyIcon
                      icon={<FaBus className="text-red-500 mr-2" />}
                      label="Ownership Type"
                      value={job?.plot_ownership || "N/A"}
                    />
                    <PropertyIcon
                      icon={<FaToriiGate className="text-green-600 mr-2" />}
                      label="Gated Society"
                      value={job?.is_gated ? "Yes" : "No"}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <PropertyIcon
                      icon={<FaSchool className="text-orange-500 mr-2" />}
                      label="Amenities"
                      value="Yes"
                    />
                    <PropertyIcon
                      icon={
                        <MdRealEstateAgent className="text-pink-500 mr-2" />
                      }
                      label="Possesion Status"
                      value={job?.possesion_status || "N/A"}
                    />
                  </div>
                </>
              ) : (
                // Default block if iscity is false
                <>
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-gray-300 mb-6">
                    <PropertyIcon
                      icon={<FaHome className="text-blue-500 mr-2" />}
                      label="Property Ownership"
                      value="Freehold"
                    />
                    <PropertyIcon
                      icon={<FaToriiGate className="text-green-600 mr-2" />}
                      label="Gated Community"
                      value={job?.is_gated ? "Yes" : "No"}
                    />
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-gray-300 mb-6">
                    <PropertyIcon
                      icon={<FaCalendarAlt className="text-red-500 mr-2" />}
                      label="Possession"
                      value={job?.possession_status || "N/A"}
                    />
                    <PropertyIcon
                      icon={<FaCheckCircle className="text-indigo-500 mr-2" />}
                      label="Approved by"
                      value={job?.authority_body || "N/A"}
                    />
                  </div>

                  {/* Row 3 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <PropertyIcon
                      icon={<FaBorderStyle className="text-orange-500 mr-2" />}
                      label="Boundary Wall"
                      value={job?.boundary_wall ? "Yes" : "No"}
                    />

                    <PropertyIcon
                      icon={<FaCompass className="text-pink-500 mr-2" />}
                      label="Plot Facing"
                      value={job?.plot_facing || "N/A"} // this is fine if it's text
                    />
                  </div>
                </>
              )}
            </div>

            {/* Posted By Section */}
          </div>
        </div>
      </div>
      <div className="bg-gray-100 border-t-2 w-full p-2">
        <div>
          <div
            id="about"
            className="hidden sm:block max-w-6xl  px-2 sm:px-4 py-3"
          >
            <div className="bg-white p-6 rounded-md shadow-sm">
              <h2 className="text-base sm:text-xl font-bold mb-4 border-b-2 pb-4 text-gray-800">
                {job?.is_project || job?.is_project
                  ? `About ${job?.title || "Project"}`
                  : "About Property"}
              </h2>
              <p className="text-gray-900 mb-4">
                {job?.plot_desc || "No details provided."}
              </p>
            </div>
          </div>
          <div id="highlights" className="max-w-6xl  px-2 sm:px-4 py-3">
            <div className="bg-white p-6 rounded-md shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 border-b-2 pb-4">
                Highlights
              </h2>

              {job?.highlights ? (
                <ul className="list-disc list-inside text-gray-900 text-base leading-relaxed">
                  {job.highlights
                    .split(/\s*[\n,]\s*|\s{2,}/) // Split by newline, comma, or multiple spaces
                    .filter((item) => item.trim() !== "")
                    .map((item, index) => (
                      <li key={index}>{item.trim()}</li>
                    ))}
                </ul>
              ) : (
                <p className="text-gray-500">Highlights not available.</p>
              )}
            </div>
          </div>

          {/* <div id="nearby" className="max-w-6xl   px-2 sm:px-4 py-3">
            <div className="bg-white p-6 rounded-md shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 border-b-2 pb-4">
                Nearby Places
              </h2>

              {job?.nearby?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-gray-700">
                  {job.nearby.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-md shadow-sm hover:shadow-md transition"
                    >
                      <div className="text-sm">{getNearbyIcon(item)}</div>
                      <span className="text-gray-900 text-base">{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-gray-500 italic">
                  Nearby data not available.
                </div>
              )}
            </div>
          </div>
              <div id="nearby" className="max-w-6xl   px-2 sm:px-4 py-3">
            <div className="bg-white p-6 rounded-md shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 border-b-2 pb-4">
                Nearby Places
              </h2>

          <PropertyMap lat={26.7459943} lng={75.8642273} />
            </div>
          </div> */}

          

          <div id="nearby" className="max-w-6xl px-2 sm:px-4 py-3">
            <div className="bg-white p-6 rounded-md shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 border-b-2 pb-4">
                Amenities
              </h2>

              {job?.amenities?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-gray-700">
                  {job.amenities.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-md shadow-sm hover:shadow-md transition"
                    >
                      <div className="text-sm">{getAmenitiesIcon(item)}</div>
                      <span className=" text-gray-900 text-base">{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">Amenities not available.</p>
              )}
            </div>
          </div>

          {job?.verification_status === "verified" && (
            <div id="plotss" className="max-w-6xl px-2 sm:px-4 py-6">
              <div className="bg-white p-6 rounded-md shadow-sm">
                <h2 className="text-lg sm:text-xl font-bold mb-6 text-gray-800 border-b-2 pb-4">
                  🏡 Site Plan – Available Plots
                </h2>

                {/* Legend */}
                <div className="flex gap-6 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-300 rounded-sm border border-green-600"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-300 rounded-sm border border-red-600"></div>
                    <span>Booked</span>
                  </div>
                </div>

                {plotss.length > 0 ? (
                  <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12 gap-2">
                    {plotss.map((plot) => (
                      <div
                        key={plot.id}
                        className={`flex flex-col items-center justify-center px-2 py-3 rounded-md shadow-sm border text-center cursor-pointer transition
                ${
                  plot.booked
                    ? "bg-red-200 text-red-700 cursor-not-allowed"
                    : "bg-green-100 hover:bg-green-200 text-green-900"
                }`}
                        onClick={() => !plot.booked && setSelectedPlot(plot)}
                      >
                        <span className="font-semibold text-xs">
                          {plot.name}
                        </span>
                        <span className="text-[10px] text-gray-600">
                          {plot.area} sqft
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No plots available.</p>
                )}
              </div>

              {/* Plot Detail Modal */}
              {selectedPlot && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                  <div className="bg-white w-[95%] sm:w-[500px] rounded-xl p-6 shadow-lg relative">
                    {/* Close Button */}
                    <button
                      className="absolute top-3 right-3 text-gray-500 hover:text-black"
                      onClick={() => setSelectedPlot(null)}
                    >
                      ✖
                    </button>

                    <h3 className="text-lg font-bold mb-4 text-gray-800 text-center">
                      {selectedPlot.name}
                    </h3>

                    <div className="space-y-3 text-gray-700">
                      <p className="flex items-center">
                        <Ruler className="mr-2 text-green-600" size={16} />
                        <span className="font-bold mr-2">Area:</span>
                        <span>{selectedPlot.area} sqft</span>
                      </p>
                      <p className="flex items-center">
                        <MapPin className="mr-2 text-red-500" size={16} />
                        <span className="font-bold mr-2">Block:</span>
                        <span>{selectedPlot.location}</span>
                      </p>
                      <p className="flex items-center">
                        <ArrowUpDown className="mr-2 text-blue-500" size={16} />
                        <span className="font-bold mr-2">Open Sides:</span>
                        <span>{selectedPlot.openSides}</span>
                      </p>
                      <p className="flex items-center">
                        <Sun className="mr-2 text-yellow-500" size={16} />
                        <span className="font-bold mr-2">Facing:</span>
                        <span>{selectedPlot.facing}</span>
                      </p>
                      <p className="flex items-center">
                        <FaRoad className="mr-2 text-gray-600" size={16} />
                        <span className="font-bold mr-2">Road Width:</span>
                        <span>{selectedPlot.roadWidth}</span>
                      </p>
                      <p className="flex items-center">
                        <Tag className="mr-2 text-green-700" size={16} />
                        <span className="font-bold mr-2">Base Price:</span>
                        <span>₹{selectedPlot.basePrice.toLocaleString()}</span>
                      </p>
                      <p className="flex items-center">
                        <Tag className="mr-2 text-purple-600" size={16} />
                        <span className="font-bold mr-2">PLC (10%):</span>
                        <span>₹{selectedPlot.plc.toLocaleString()}</span>
                      </p>
                      <p className="flex items-center">
                        <Tag className="mr-2 text-blue-600" size={16} />
                        <span className="font-bold mr-2">Total Price:</span>
                        <span>₹{selectedPlot.totalPrice.toLocaleString()}</span>
                      </p>
                    </div>

                    <button
                      className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all duration-300"
                      onClick={() => alert("Proceeding to payment...")}
                    >
                      Book Now & Pay
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {job?.verification_status === "verified" && (
            <div id="location" className="max-w-6xl px-2 sm:px-4 py-3">
              <div className="bg-white p-6 rounded-md shadow-sm">
                <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 border-b-2 pb-4">
                  Property Location
                </h2>

                {job?.latitude && job?.longitude ? (
                  <div className="rounded-md overflow-hidden shadow-sm">
                    <iframe
                      title="Property Location"
                      width="100%"
                      height="350"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://www.google.com/maps?q=${job.latitude},${job.longitude}&hl=en&z=15&output=embed&markers=${job.latitude},${job.longitude}`}
                    ></iframe>
                  </div>
                ) : (
                  <p className="text-gray-500">Location not available.</p>
                )}
              </div>
            </div>
          )}

          {(job?.is_project || job?.is_project) && (
            <div id="site-plan" className="max-w-6xl  px-2 sm:px-4 py-3">
              <div className="bg-white p-6 rounded-md shadow-sm">
                {/* Heading */}
                <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 border-b-2 pb-4">
                  Project Site Plan
                </h2>

                {/* Site Plan Image */}
                {job?.site_plan_image ? (
                  <div className="mb-8 flex justify-center">
                    <img
                      src={job.site_plan_image}
                      alt="Site Plan"
                      onClick={() => setIsPlanOpen(true)}
                      className="w-[600px] h-[200px] sm:h-[300px] object-contain rounded-xl shadow-sm border cursor-pointer hover:scale-[1.02] transition"
                    />
                  </div>
                ) : (
                  <p className="text-gray-500 text-center">
                    Site plan image not available.
                  </p>
                )}

                {isPlanOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
                    <div className="relative bg-white rounded-xl max-w-5xl w-full p-4 sm:p-6">
                      {/* Close Button */}
                      <button
                        onClick={() => setIsPlanOpen(false)}
                        className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl font-bold"
                      >
                        ✕
                      </button>

                      {/* Modal Heading */}
                      <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800">
                        Project Site Plan
                      </h3>

                      {/* Big Image */}
                      <div className="flex justify-center">
                      <img
  src={job.site_plan_image}
  alt="Project Site Plan"
  loading="lazy"
  decoding="async"
  onClick={() => setIsPlanOpen(true)}
  className="
    w-full
    max-w-4xl
    h-auto
    object-contain
    rounded-xl
    border
    shadow-sm
    cursor-pointer
    hover:scale-[1.01]
    transition
  "
/>
                      </div>
                    </div>
                  </div>
                )}
{/* Area Unit Selector */}
<div className="flex justify-center mb-6">
  <div className="inline-flex rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
    <button
      onClick={() => setAreaUnit("sqyd")}
      className={`px-4 py-2 text-sm font-medium transition-all ${
        areaUnit === "sqyd"
          ? "bg-blue-600 text-white"
          : "bg-white text-gray-700 hover:bg-gray-50"
      }`}
    >
      Sq. Yd.
    </button>

    <button
      onClick={() => setAreaUnit("sqft")}
      className={`px-4 py-2 text-sm font-medium transition-all ${
        areaUnit === "sqft"
          ? "bg-blue-600 text-white"
          : "bg-white text-gray-700 hover:bg-gray-50"
      }`}
    >
      Sq. Ft.
    </button>
  </div>
</div>

{/* Plot Selection Navbar */}
{plots.length > 0 && (
  <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6">
    {plots.map((plot, idx) => {
      const sqft = Number(plot.area) || 0;
      const sqyd = sqft / 9;

      return (
        <button
          key={idx}
          onClick={() => setSelectedIndex(idx)}
          className={`px-4 sm:px-5 py-2 rounded-full text-sm border transition-all duration-200 font-medium ${
            selectedIndex === idx
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
   {areaUnit === "sqyd"
  ? `${Math.round(sqyd)} Sq. Yd.`
  : `${sqft.toLocaleString()} Sq. Ft.`}
        </button>
      );
    })}
  </div>
)}

{/* Plot Details */}
<div className="relative min-h-[180px]">
  {plots.map((plot, idx) => {
    const sqft = Number(plot.area) || 0;
    const sqyd = sqft / 9;
    const displayArea =
  areaUnit === "sqyd"
    ? `${Number(sqyd.toFixed(2)).toLocaleString()} Sq. Yd.`
    : `${sqft.toLocaleString()} Sq. Ft.`;

    return (
      <div
        key={idx}
        className={`absolute top-0 left-0 w-full transition-all duration-500 ease-linear ${
          selectedIndex === idx
            ? "opacity-100 scale-100 z-10"
            : "opacity-0 scale-95 z-0 pointer-events-none"
        }`}
      >
      <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 bg-white">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="space-y-3 text-gray-700">
<p className="text-base">
  <span className="font-semibold text-gray-900">
    📐 Plot Area:
  </span>{" "}
  {displayArea}
</p>

      <p className="text-base">
        <span className="font-semibold text-gray-900">
          💰 Price:
        </span>{" "}
        {Number(plot?.price) > 0 &&
        !Number.isNaN(Number(plot.price))
          ? `₹ ${Number(plot.price).toLocaleString("en-IN")}`
          : "Price On Request"}
      </p>
    </div>
  </div>
</div>
      </div>
    );
  })}
</div>
              </div>
            </div>
          )}

          {/* Project Brochure Section */}
          {(job?.is_project || job?.is_project) && (
            <div className="max-w-6xl px-2 sm:px-4 py-3 mt-6">
              <div className="bg-white p-6 rounded-md shadow-sm">
                <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 border-b-2 pb-4">
                  Project Brochure
                </h2>

                {(() => {
                  // Ensure it's always an array
                  let docs = [];
                  if (Array.isArray(job?.verification_docs)) {
                    docs = job?.verification_docs;
                  } else if (typeof job?.verification_docs === "string") {
                    docs = job?.verification_docs
                      .split(",")
                      .map((doc) => doc.trim())
                      .filter(Boolean);
                  }

                  return docs.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {docs.map((doc, idx) => {
                        const isImage = /\.(jpg|jpeg|png|gif)$/i.test(doc);
                        const isPDF = /\.pdf$/i.test(doc);

                        return (
                          <div
                            key={idx}
                            className="border rounded-lg p-3 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition"
                          >
                            {isImage ? (
                              <img
                                src={doc}
                                alt={`Brochure ${idx + 1}`}
                                className="w-full h-40 object-cover rounded"
                              />
                            ) : isPDF ? (
                              <div className="flex flex-col items-center gap-2 py-6">
                                <span className="text-red-500 text-5xl">
                                  📄
                                </span>
                                <span className="text-sm text-gray-700 truncate w-full text-center">
                                  PDF Brochure
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-2 py-6">
                                <span className="text-blue-500 text-5xl">
                                  📄
                                </span>
                                <span className="text-sm text-gray-700 truncate w-full text-center">
                                  Document
                                </span>
                              </div>
                            )}

                            {/* View Button */}
                            <a
                              href={doc}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition"
                            >
                              View
                            </a>

                            {/* Download Button */}
                            <button
                              onClick={() =>
                                downloadFile(
                                  doc,
                                  `brochure-${idx + 1}${isPDF ? ".pdf" : ""}`
                                )
                              }
                              className="mt-1 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition"
                            >
                              Download
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center">
                      No project brochures available.
                    </p>
                  );
                })()}
              </div>
            </div>
          )}

          {/* Price Section (No Plans) */}
        </div>
        <div
          id="nearby"
          className="max-w-6xl  px-2 sm:px-4 py-3 hidden sm:block"
        >
          <div className="bg-white rounded-md p-6 shadow-sm border">
            <h2 className="text-xl font-bold mb-6 text-gray-800 border-b pb-4">
              Seller Information
            </h2>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Dummy Profile Picture */}
          {job?.user_image ? (
  <img
    src={job.user_image}
    alt="Seller Profile"
    className="w-24 h-24 rounded-full object-contain border-2 border-gray-300"
  />
) : (
  <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-semibold border-2 border-gray-300">
    {job?.user_name?.charAt(0)?.toUpperCase() || "U"}
  </div>
)}

              {/* Seller Details */}
              <div className="flex-1 text-gray-900 space-y-2">
                <p>
                  <span className="font-bold">Name:</span>{" "}
                  {job?.user_name || "N/A"}
                </p>
                <p>
                  <span className="font-bold">Role:</span>{" "}
                  {job?.posted_by || "Owner"}
                </p>

                {user?.id ? (
                  showPhone ? (
                    <p>
                      <span className="font-medium">Phone:</span>{" "}
                      <span className="text-indigo-600 font-semibold">
                        {job?.contact_number?.replace(/^\+?91/, "") ||
                          "8955665566"}
                      </span>
                    </p>
                  ) : (
                    <button
                      onClick={() => setShowPhone(true)}
                      className="text-blue-600 font-normal border border-blue-600 px-3 py-1 rounded hover:bg-blue-50 transition"
                    >
                      Show Phone Number
                    </button>
                  )
                ) : (
                  <button
                    onClick={() => {
                      setPopupMessage(
                        "Please sign in to view the contact number."
                      );
                      setShowPopup(true);
                    }}
                    className="text-blue-600 font-medium border border-blue-600 px-3 py-1 rounded hover:bg-blue-50 transition"
                  >
                    Show Phone Number
                  </button>
                )}
              </div>

              {showPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
                  <div className="bg-white p-6 rounded-md shadow-lg w-[90%] max-w-sm text-center">
                    <p className="mb-4 text-gray-800">{popupMessage}</p>

                    <button
                      onClick={() => setShowPopup(false)}
                      className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}

              {/* Enquiry Button */}

              <div className="w-full md:w-auto">
                <ApplyJobDrawer
                  job={job}
                  user={user}
                  fetchJob={fnJob}
                  applied={
                    !!job?.applications?.find(
                      (ap) => ap.candidate_id === user?.id
                    )
                  }
                  onSuccess={() => {
                    console.log("Enquiry submitted successfully");
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {isImageModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center px-4">
          {/* Previous Button */}
          {selectedImageIndex > 0 && (
            <button
              onClick={() => setSelectedImageIndex((prev) => prev - 1)}
              className="text-black text-3xl mr-4 bg-white hover:bg-white/20 p-4 rounded-full "
            >
              ‹
            </button>
          )}

          <div className="relative max-w-5xl w-full h-[80vh] animate-fadeIn">
            <img
              src={images[selectedImageIndex]}
              alt="Enlarged View"
              className="object-contain w-full h-full rounded-xl"
            />

            {/* Close Button */}
            <button
              onClick={() => setIsImageModalOpen(false)}
              className="absolute top-4 right-4 text-white text-2xl font-bold"
            >
              ✕
            </button>
          </div>

          {/* Next Button */}
          {selectedImageIndex < images.length - 1 && (
            <button
              onClick={() => setSelectedImageIndex((prev) => prev + 1)}
              className="text-black text-3xl ml-4 bg-white hover:bg-white/20 p-4 rounded-full "
            >
              ›
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// Reusable Subcomponents
const FeatureIcon = ({ label, value, icon }) => (
  <div className="flex items-center gap-2">
    {icon}
    <div className="text-left">
      <p className="text-gray-900 font-bold">{label}</p>
      <p className="text-gray-700 font-medium">{value}</p>
    </div>
  </div>
);

const PropertyIcon = ({ icon, label, value }) => (
  <div className="flex items-center">
    {icon}
    <p className="text-gray-900 font-semibold">
      {label}: <span className="font-normal text-gray-700">{value}</span>
    </p>
  </div>
);

export default JobPage;
