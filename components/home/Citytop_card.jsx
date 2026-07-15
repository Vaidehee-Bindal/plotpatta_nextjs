"use client";

 
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Ruler, Heart, MapPin, Sparkles, Share2,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@/components/shared/navigation";
import { useUser } from "@/components/shared/clerk";
import { useCallback, useMemo, useRef, useState } from "react";
import useSavedJobs from "@/hooks/useSavedJobs";
import { ApplyJobDrawer } from "@/components/property/apply-job";
import { MdVerified } from "react-icons/md";
import { FaRoad } from "react-icons/fa";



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

const CitytopProject_Card = ({
  job,
  fn: fnJob,

}) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { saved, toggleSave, loading } = useSavedJobs(job.id);
  const copyTimeout = useRef(null);
  const [copied, setCopied] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const slugify = useCallback((text) => {
  return text
    ?.toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "na";
}, []);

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

  const unitLabel =
    unit === "sqyd"
      ? "sq.yd."
      : unit === "sqm"
      ? "sq.m."
      : "sq.ft.";

  // Direct per sqft price
  if (perSqft > 0 && !Number.isNaN(perSqft)) {
    const convertedRate =
      unit === "sqyd"
        ? perSqft * 9
        : unit === "sqm"
        ? perSqft * 10.7639
        : perSqft;

    return `Starts @ ₹ ${Math.round(convertedRate).toLocaleString(
      "en-IN"
    )}/${unitLabel}`;
  }

  // Calculate avg price from total price / area
  const price = Number(job?.price);
  const area = Number(job?.area_sqft);

  if (
    price > 0 &&
    area > 0 &&
    !Number.isNaN(price) &&
    !Number.isNaN(area)
  ) {
    const rate = Math.round(price / area);

    const convertedRate =
      unit === "sqyd"
        ? rate * 9
        : unit === "sqm"
        ? rate * 10.7639
        : rate;

    return `Avg. Price ₹ ${Math.round(convertedRate).toLocaleString(
      "en-IN"
    )}/${unitLabel}`;
  }

  return "Rate: On Request";
}, [job?.per_sqft_price, job?.price, job?.area_sqft, unit]);

const coverImage =
  job.cover_image ||
  "https://placehold.co/600x400?text=No+Photo+Available";

  const handleCopyLink = () => {
    const link = `${window.location.origin}/properties/${job.id}-${slugify(job.title)}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    clearTimeout(copyTimeout.current);
    copyTimeout.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="
  flex flex-col lg:flex-row overflow-hidden 
  hover:shadow-md transition duration-300 
  mb-6 relative w-full max-h-full 
  lg:min-h-[400px] lg:max-h-[400px]

">

    
    {/* Image Carousel */}
      <div className="  relative
  w-full
  aspect-[16/9]
  lg:w-1/2
  lg:h-auto
  overflow-hidden">
    <div className="  w-full
  h-full
  relative
  overflow-hidden
  group">

  {/* Skeleton Loader */}
  {!imageLoaded && (
    <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 z-10" />
  )}

  {/* Blur Background */}
  <div
    className={`
      absolute inset-0 
      bg-gray-200 
      transition-all duration-500
      ${imageLoaded ? "opacity-0" : "opacity-100 blur-xl"}
    `}
  />

  <img
src={getOptimizedUrl(coverImage, 600, 400)}
    alt={job.title || "listing"}
    loading="eager"
    decoding="async"
    fetchPriority="high"
    width="600"
    height="400"
    onLoad={() => setImageLoaded(true)}
    onError={(e) => {
      e.target.src = "https://placehold.co/600x400?text=No+Photo";
      setImageLoaded(true);
    }}
    className={`
      w-full h-full object-cover aspect-[16/9]
      transition-all duration-700 ease-out
      group-hover:scale-105
      ${imageLoaded
        ? "opacity-100 blur-0"
        : "opacity-0 blur-md scale-110"}
    `}
  />

  {/* Dark Overlay Hover */}
  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />

</div>

       <div className="absolute top-2 left-2 bg-red-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-2 ml-2">
          <MdVerified size={14} /> CITY'S TOP
        </div>

        <div className="flex md:flex lg:hidden absolute top-2 right-2 gap-2 z-10">
          <Button size="icon" onClick={toggleSave} disabled={loading} variant="outline" className="p-1 h-7 w-7 border-yellow-400">
            {saved ? <Heart size={14} fill="red" stroke="red" /> : <Heart size={14} />}
          </Button>
          <Button onClick={handleCopyLink} variant="outline" size="icon" className="flex items-center justify-center p-1 h-7 w-7 border-yellow-400"><Share2 size={12} /></Button>
        </div>
      </div>

      {/* Right Content */}
      <div onClick={() => navigate(`/properties/${slugify(job.title)}-${job.id}`)} className="flex-1 sm:p-4 px-4 pb-4 pt-3 flex flex-col justify-start transition duration-200 cursor-pointer relative mt-0 
bg-gradient-to-bl from-[#a7f3d0] via-[#ffffff] to-[#d1fae5] ">
        <CardHeader className="p-0 ">
          <div className="flex flex-col justify-between w-full">
            <CardTitle className="text-base sm:text-lg md:text-xl font-semibold truncate sm:whitespace-normal ">{job.title}</CardTitle>
            <div className="hidden lg:flex absolute top-2 right-4 gap-1 sm:gap-2 z-10">
              <Button type="button" variant="outline" size="icon" aria-label={saved ? "Remove from saved" : "Save this job"} onClick={(e) => { e.stopPropagation(); toggleSave(); }} disabled={loading} className="w-7 h-7 sm:h-10 sm:w-10 border-yellow-400">
                {saved ? <Heart size={14} fill="red" stroke="red" /> : <Heart size={14} />}
              </Button>
              <Button type="button" onClick={(e) => { e.stopPropagation(); handleCopyLink(); }} variant="outline" size="icon" aria-label="Copy link to this job" className="w-7 h-7 sm:h-10 sm:w-10 flex items-center justify-center border-yellow-400">
                <Share2 size={12} />
              </Button>
            </div>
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

   {/* <CardDescription className="text-xs sm:text-sm text-gray-600 truncate sm:whitespace-normal mb-1">{job.plot_desc}</CardDescription> */}


          <p className="text-green-700 text-base md:text-xl font-semibold mb-1">
  {priceDisplay}
  {priceDisplay !== "Price On Request" && " onwards"}
</p>

<p className="hidden sm:block text-[10px] sm:text-xs text-gray-500 italic mb-3">
  {perSqftRate}
</p>


            
          {/* Plot Info on mobile */}
<div className="flex md:hidden items-start border border-yellow-400  gap-10 px-3 mt-2 text-xs sm:text-sm text-gray-700 bg-gray-100 p-2 rounded-lg">
  
  {/* Left: Sizes begin at */}
  <div className="flex items-center gap-1">
    <Ruler size={14} className="text-gray-500" />
    <div>
      <p className="font-semibold text-gray-900">Size starts at</p>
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
      <p className="font-medium text-gray-900">Road width</p>
      <p className="font-medium">{job.road_width || "N/A"}</p>
    </div>
  </div>

</div>
          </div>
        </CardHeader>

        {/* Plot Info on desktop */}
        <div className="hidden sm:flex bg-white/70 backdrop-blur-sm border border-yellow-400 p-3 px-6 rounded-lg mt-2 gap-4 justify-between w-full text-sm">
      
       <div className="flex items-center gap-2">
  <Ruler size={18} className="text-gray-500" />
  <div>
    <p className="font-semibold text-gray-900">Size starts at</p>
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
    <p className="font-semibold text-gray-900">Road Width</p>
    <p className="font-normal text-gray-800">{job.road_width || "N/A"}</p>
  </div>
</div>
        <div className="flex items-center gap-2 border-l border-gray-300 pl-4">
  <BadgeCheck size={18} className="text-gray-500" />
  <div>
    <p className="font-semibold text-gray-900">Approved by</p>
    <p className="font-normal text-gray-700">
      {job.authority_body || "Not Disclosed"}
    </p>
  </div>
</div>

        </div>
        {/* Highlights & Nearby */}
      <div className="hidden md:block mt-1 text-sm space-y-2">
  <div className="block mt-6 text-sm space-y-2">
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-green-500" />
        <span className="font-semibold text-gray-900">Amenities:</span>
        <div className="flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap">
          {Array.isArray(job.amenities) && job.amenities.length > 0 ? (
            job.amenities.slice(0, 5).map((item, i) => (
              <span key={i} className="bg-green-100 border border-yellow-400 text-gray-900 px-3 py-1 rounded-md text-[13px]">
                {item}
              </span>
            ))
          ) : (
            <span className="text-gray-500">N/A</span>
          )}
        </div>
      </div>
    </div>
    <div>
      <div className="flex items-center gap-2 mb-2">
        <MapPin className="w-4 h-4 text-blue-500" />
        <span className="font-semibold text-gray-900">Nearby:</span>
        <div className="flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap">
          {Array.isArray(job.nearby) && job.nearby.length > 0 ? (
            job.nearby.slice(0, 3).map((item, i) => (
              <span key={i} className="bg-blue-100 text-gray-900 px-3 py-1 rounded-md text-[13px]">
                {item}
              </span>
            ))
          ) : (
            <span className="text-gray-500">N/A</span>
          )}
        </div>
      </div>
    </div>
  </div>
</div>


        {/* Footer */}
        <CardContent className="p-0 mt-4 flex flex-wrap justify-between items-center gap-3 border-t pt-4 w-full" onClick={(e) => e.stopPropagation()}>
<div className="flex items-center gap-3 flex-1 min-w-0">
  {job?.user_image ? (
    <div
      className="
        relative shrink-0
        rounded-full
        p-[1px]
        bg-gradient-to-br from-yellow-400/70 to-orange-400/60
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
        bg-gradient-to-br from-yellow-400 to-orange-400
        flex items-center justify-center
        text-black font-semibold text-sm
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

          <div className="flex items-center gap-2 flex-shrink-0"><ApplyJobDrawer job={job} fetchJob={fnJob} applied={!!job?.applications?.find((ap) => ap.candidate_id === user?.id)} className="text-xs px-3 py-1.5 sm:text-sm sm:px-4 sm:py-2" /></div>
        </CardContent>
      </div>
    </Card>
  );
};

export default CitytopProject_Card;








