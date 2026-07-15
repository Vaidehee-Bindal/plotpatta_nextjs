"use client";

 
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Ruler,Heart, Share2, BadgeCheck} from "lucide-react";
import { Button } from "@/components/ui/button";
import useFetch from "@/hooks/use-fetch";
import { deleteJob } from "@/services/property";
import { useState, useMemo, useRef } from "react";
import { MdVerified } from "react-icons/md";
import useSavedJobs from "@/hooks/useSavedJobs";
import { ApplyJobDrawer } from "@/components/property/apply-job";
import { useNavigate } from "@/components/shared/navigation";
import { useUser } from "@/components/shared/clerk";
import { FaRoad } from "react-icons/fa";

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

const getOptimizedUrl = (
  url,
  width = 600,
  height = 400
) => {
  if (!url) {
    return "https://res.cloudinary.com/dz6qkksvj/image/upload/v1754157510/no-image-symbol-missing-available-icon-gallery-vector-45703245_tqcg0l.jpg";
  }

  if (url.includes("res.cloudinary.com")) {
    return url.replace(
      "/upload/",
      `/upload/f_auto,q_auto,w_${width},h_${height},c_fill,dpr_auto/`
    );
  }

  return `https://res.cloudinary.com/dz6qkksvj/image/fetch/f_auto,q_auto,w_${width},h_${height},c_fill,dpr_auto/${encodeURIComponent(
    url
  )}`;
};

const Featured_Card = ({ job, fn: fnJob, onjobAction = () => {}, showDelete = false }) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { saved, toggleSave, loading } = useSavedJobs(job.id);
  const { fn: fnDelete } = useFetch(deleteJob, { job_id: job.id });
  const [copied, setCopied] = useState(false);
  const copyTimeout = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);

const [unit, setUnit] = useState("sqyd");

const formatArea = (areaInSqft) => {
  if (!areaInSqft) return "N/A";

  switch (unit) {
    case "sqft":
      return Math.round(areaInSqft).toLocaleString();

    case "sqyd":
      return Math.round(areaInSqft / 9).toLocaleString();

    case "sqm":
      return Math.round(areaInSqft / 10.7639).toLocaleString();

    default:
      return Math.round(areaInSqft).toLocaleString();
  }
};

  const handleCopyLink = (e) => {
    e.stopPropagation();
    const link = `${window.location.origin}/properties/${job.id}-${slugify(job.title)}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    clearTimeout(copyTimeout.current);
    copyTimeout.current = setTimeout(() => setCopied(false), 2000);
  };


 const formatPrice = (price) => {
  const num = Number(price);
  if (!num || Number.isNaN(num) || num <= 0) return null;

  if (num >= 10000000) return `₹ ${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹ ${(num / 100000).toFixed(2)} Lac`;

  return `₹ ${num.toLocaleString("en-IN")}`;
};


const priceDisplay = useMemo(() => {
  const min = Number(job?.min_price ?? job?.price);
  const max = Number(job?.max_price);

  const validMin = min > 0 && !Number.isNaN(min);
  const validMax = max > 0 && !Number.isNaN(max);

  if (validMin && validMax && min !== max) {
    return `${formatPrice(min)} - ${formatPrice(max)}`;
  }

  if (validMin) return formatPrice(min);

  return "Price On Request";
}, [job?.min_price, job?.max_price, job?.price]);


const perSqftRate = useMemo(() => {
  const perSqft = Number(job?.per_sqft_price);

  if (perSqft > 0 && !Number.isNaN(perSqft)) {
    return `Starts @ ₹ ${perSqft.toLocaleString("en-IN")}/sq.ft.`;
  }

  const price = Number(job?.price);
  const area = Number(job?.area_sqft);

  if (
    price > 0 &&
    area > 0 &&
    !Number.isNaN(price) &&
    !Number.isNaN(area)
  ) {
    const rate = Math.round(price / area);
    return `Avg. Price ₹ ${rate.toLocaleString("en-IN")}/sq.ft.`;
  }

  return "Rate: On Request";
}, [job?.per_sqft_price, job?.price, job?.area_sqft]);


const coverImage =
  job.cover_image ||
  "https://placehold.co/600x400?text=No+Photo+Available";



  return (
    <Card className="flex flex-col overflow-hidden hover:shadow-md transition duration-300 w-full cursor-pointer ">
      {/* Image Carousel */}
      <div className="relative h-[150px] w-full md:h-[250px] sm:h-[250px]">
    {/* Optimized Image Section */}
<div className="relative h-[150px] w-full md:h-[250px] sm:h-[250px] overflow-hidden group">

  {/* Shimmer Skeleton */}
  {!imageLoaded && (
    <div className="absolute inset-0 z-20 overflow-hidden bg-gray-200">
      <div className="absolute inset-0 animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200" />
    </div>
  )}

  {/* Blur Background */}
  <div
    className={`
      absolute inset-0 bg-gray-200 transition-all duration-700
      ${imageLoaded ? "opacity-0 blur-0" : "opacity-100 blur-xl"}
    `}
  />

  {/* Main Image */}
  <img
     src={getOptimizedUrl(coverImage, 600, 400)}
    alt={job.title || "Property"}
    loading="eager"
    decoding="async"
    fetchPriority="high"
    width="600"
    height="400"
    onLoad={() => setImageLoaded(true)}
    onError={(e) => {
      e.target.src =
        "https://placehold.co/600x400?text=No+Photo";
      setImageLoaded(true);
    }}
    className={`
      w-full h-full object-cover
      transition-all duration-700 ease-out
      group-hover:scale-105
      will-change-transform
      ${imageLoaded
        ? "opacity-100 blur-0 scale-100"
        : "opacity-0 blur-md scale-110"}
    `}
  />

  {/* Premium Dark Hover Overlay */}
  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />

  {/* Featured Badge */}
  <div className="absolute top-2 left-2 bg-red-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-2 ml-2 z-30">
    <MdVerified size={14} />
    FEATURED
  </div>

  {/* Save & Share */}
  <div className="absolute top-2 right-2 flex gap-1 sm:gap-2 z-30">

    <Button
      variant="outline"
      size="icon"
      onClick={(e) => {
        e.stopPropagation();
        toggleSave();
      }}
      disabled={loading}
      className="w-7 h-7 sm:h-8 sm:w-8 bg-white/90 backdrop-blur-md"
    >
      {saved ? (
        <Heart size={14} fill="red" stroke="red" />
      ) : (
        <Heart size={14} />
      )}
    </Button>

    <Button
      onClick={handleCopyLink}
      variant="outline"
      size="icon"
      className="w-7 h-7 sm:h-8 sm:w-8 flex items-center justify-center bg-white/90 backdrop-blur-md"
    >
      <Share2 size={12} />
    </Button>

  </div>
</div>
      </div>

      {/* Card Content */}
 <div
  className="px-4 pb-4 pt-3 sm:p-4 flex flex-col justify-between flex-1 w-full bg-[linear-gradient(90deg,_#e2c873_-40.09%,_#fffbf2_100%)]"
  onClick={(e) => {
    e.stopPropagation();

    navigate(
      `/properties/${slugify(job.title)}-${job.id}`
    );
  }}
>
        <CardHeader className="hidden sm:block p-0 mb-2 w-full">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start w-full gap-2">
            <div className="flex-1">
              <CardTitle className="text-base sm:text-lg md:text-xl font-semibold truncate sm:whitespace-normal">
                {job.title}
              </CardTitle>
               <CardDescription className="text-xs sm:text-sm text-gray-600 mb-[2px]">
{job?.locality
  ? job.locality
      .split(" ")
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
  : "No description provided."},{" "}
{job?.city
  ?.split(" ")
  .map(w => w.charAt(0).toUpperCase() + w.slice(1))
  .join(" ")}
</CardDescription>
            </div>
            <div className="flex flex-col items-start sm:items-end">
                    <p className="text-[#7a5c1e] text-base md:text-xl font-semibold mb-1">
  {priceDisplay}
  {priceDisplay !== "Price On Request" && " onwards"}
</p>
            </div>
          </div>
        </CardHeader>

        <CardHeader className="sm:hidden block p-0 ">
          <div className="flex flex-col justify-between w-full">
            <CardTitle className="text-base sm:text-lg md:text-lh font-semibold truncate sm:whitespace-normal mb-1">{job.title}</CardTitle>
            <div className="hidden lg:flex absolute top-2 right-4 gap-1 sm:gap-2 z-10">
              <Button type="button" variant="outline" size="icon" aria-label={saved ? "Remove from saved" : "Save this job"} onClick={(e) => { e.stopPropagation(); toggleSave(); }} disabled={loading} className="w-7 h-7 sm:h-10 sm:w-10">
                {saved ? <Heart size={14} fill="red" stroke="red" /> : <Heart size={14} />}
              </Button>
              <Button type="button" onClick={(e) => { e.stopPropagation(); handleCopyLink(); }} variant="outline" size="icon" aria-label="Copy link to this job" className="w-7 h-7 sm:h-10 sm:w-10 flex items-center justify-center">
                <Share2 size={12} />
              </Button>
            </div>
            <CardDescription className="text-xs sm:text-sm text-gray-600 truncate sm:whitespace-normal mb-1">{job.plot_desc}</CardDescription>
             <p className="text-green-700 text-base md:text-xl font-semibold mb-1">
  {priceDisplay}
  {priceDisplay !== "Price On Request" && "onwards"}
</p>

<p className="hidden sm:block text-[10px] sm:text-xs text-gray-500 italic mb-3">
  {perSqftRate}
</p>


            
          {/* Plot Info on mobile */}
<div className="flex md:hidden items-start gap-10 px-2 mt-2 text-xs sm:text-sm text-gray-700 bg-white/60 backdrop-blur-sm border-black p-2 rounded-lg border border-black">
  
  {/* Left: Sizes begin at */}
  <div className="flex items-center gap-1">
    <Ruler size={14} className="text-gray-500" />
    <div>
      <p className="font-semibold text-black">Size starts at</p>
      <p className="font-normal flex items-center gap-2">
        {job.area_sqft ? formatArea(job.area_sqft) : "N/A"}
        <select
          value={unit}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => setUnit(e.target.value)}
          className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
          style={{ border: "none", background: "transparent" }}
        >
          <option value="sqft">sq.ft</option>
          <option value="sqyd">sq.yd</option>
          <option value="sqm">sq.m</option>
        </select>
        <span className="-ml-4 pointer-events-none text-indigo-600 text-xs">▼</span>
      </p>
    </div>
  </div>

  {/* Right: Road width */}
  <div className="flex items-center gap-1">
    <FaRoad size={14} className="text-gray-500" />
    <div>
      <p className="font-medium text-black">Road width</p>
      <p className="font-medium">{job.road_width || "N/A"}</p>
    </div>
  </div>

</div>


          </div>
        </CardHeader>

        {/* Plot Info */}
        <div className="hidden sm:flex bg-white/80 backdrop-blur-sm border-black p-3 px-6 rounded-lg mt-2 gap-4 justify-between w-full text-sm border border-black">

       <div className="flex items-center gap-2">
  <Ruler size={18} className="text-gray-500" />
  <div>
    <p className="font-semibold text-black">Size starts at</p>
    <p className="font-normal flex items-center gap-2">
      {job.area_sqft ? formatArea(job.area_sqft) : "N/A"}
      <select
        value={unit}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => setUnit(e.target.value)}
  className="appearance-none bg-transparent text-sm text-indigo-600 font-medium pl-1 pr-4 cursor-pointer outline-none"
          style={{ border: "none", background: "transparent" }}
      >
        <option value="sqft">sq.ft</option>
        <option value="sqyd">sq.yd</option>
        <option value="sqm">sq.m</option>
      </select>
          <span className="-ml-4 pointer-events-none text-indigo-600  text-xs">▼</span>
    </p>
  </div>
</div>


       <div className="flex items-center gap-2 border-l border-gray-300 pl-4">
  <FaRoad size={18} className="text-gray-500" />
  <div>
    <p className="font-semibold text-black">Road Width</p>
    <p className="font-normal">{job.road_width || "N/A"}</p>
  </div>
</div>
        <div className="flex items-center gap-2 border-l border-gray-300 pl-4">
  <BadgeCheck size={18} className="text-gray-500" />
  <div>
    <p className="font-semibold text-black">Approved by</p>
    <p className="font-normal">
      {job.authority_body || "Not Disclosed"}
    </p>
  </div>
</div>

        </div>

        {/* Footer */}
        <CardContent className="p-0 mt-4 flex flex-wrap justify-between items-center gap-3 border-t border-black pt-4 w-full" onClick={(e) => e.stopPropagation()}>
<div className="flex items-center gap-3 flex-1 min-w-0">
  {job?.user_image ? (
    <div
      className="
        relative shrink-0
        rounded-full
        p-[1.5px]
        bg-black
      "
    >
      <img
  src={getOptimizedUrl(job.user_image, 100, 100)}
        alt={job?.user_name || "Seller"}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width="36"
        height="36"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        className="
          w-9 h-9 rounded-full
          object-contain
          bg-white
          p-1
          transition-all duration-300
          hover:scale-105
          shadow-sm
        "
      />
    </div>
  ) : (
    <div
      className="
        w-9 h-9 rounded-full
        bg-black
        flex items-center justify-center
        text-white font-semibold text-sm
        uppercase
        shadow-sm
        shrink-0
      "
    >
      {job?.user_name?.charAt(0) || "U"}
    </div>
  )}

  <div className="text-left flex-1 min-w-0">
    <p
      className="
        text-gray-900
        font-semibold
        text-[15px]
        leading-tight
        truncate
      "
    >
      {job?.user_name || "Unknown Seller"}
    </p>

    <p
      className="
        text-gray-500
        font-medium
        text-xs
        mt-1
        truncate
        tracking-wide
      "
    >
      {job?.posted_by || "N/A"}
    </p>
  </div>
</div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <ApplyJobDrawer
              job={job}
              fetchJob={fnJob}
              applied={!!job?.applications?.find((ap) => ap.candidate_id === user?.id)}
                  className="text-xs px-3 py-1.5 sm:text-sm sm:px-4 sm:py-2"
            />
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export default Featured_Card;









