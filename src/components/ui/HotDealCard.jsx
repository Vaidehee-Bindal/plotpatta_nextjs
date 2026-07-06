import { useMemo, useCallback, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MdVerified } from "react-icons/md";
import { Heart, Share2, Ruler, MoveHorizontal, Compass, Sparkles } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import useSavedJobs from "@/hooks/useSavedJobs";
import { ApplyJobDrawerWithPrice } from "./apply-job-hot";

const slugify = (text) =>
  text?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") || "property";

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



const HotDealCard = ({ job, fn: fnJob, onjobAction = () => {}, showDelete = false }) => {

  
  const navigate = useNavigate();
  const { saved, toggleSave, loading } = useSavedJobs(job.id);
  const [copied, setCopied] = useState(false);
  const copyTimeout = useRef(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const slug = useMemo(() => slugify(job.title), [job.title]);

 
const coverImage =
  job.cover_image ||
  "https://placehold.co/600x400?text=No+Photo+Available"
  
  const plotTitle = useMemo(() => {
    const parts = job.address?.split(',') || [];
    const locality = parts.length >= 2 ? parts[1].trim() : job.city || "Unknown";
    const toTitleCase = (str) => str?.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    return `${toTitleCase(job.plot_type)} Plot in ${toTitleCase(locality)}`;
  }, [job.address, job.city, job.plot_type]);

  const plotTitleWords = useMemo(() => plotTitle.split(" "), [plotTitle]);

  const handleCopyLink = useCallback((e) => {
    e.stopPropagation();
    const link = `${window.location.origin}/properties/${job.id}-${slug}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    clearTimeout(copyTimeout.current);
    copyTimeout.current = setTimeout(() => setCopied(false), 2000);
  }, [job.id, slug]);

  const handleToggleSave = useCallback(async (e) => {
    e.stopPropagation();
    const wasSaved = saved;
    await toggleSave();
    if (wasSaved && onjobAction) onjobAction(job.id);
  }, [saved, toggleSave, onjobAction, job.id]);


const formatPrice = (price) => {
  if (!price || price <= 0) return null; // handle zero/negative
  const num = Number(price);
  if (num >= 1e7) return `₹ ${(num / 1e7).toFixed(2)} Cr`;
  if (num >= 1e5) return `₹ ${(num / 1e5).toFixed(2)} Lac`;
  return `₹ ${num.toLocaleString("en-IN")}`;
};

const priceDisplay = useMemo(() => {
  const min = job?.min_price || job?.price;
  const max = job?.max_price;

  // Check if both min & max are valid positive numbers
  if (min > 0 && max > 0 && min !== max) return `${formatPrice(min)} - ${formatPrice(max)}`;

  // If only min is valid
  if (min > 0) return formatPrice(min);

  return "Price on Request";
}, [job?.min_price, job?.max_price, job?.price]);

  return (
    <Card
       className="relative flex flex-col overflow-hidden mb-6 cursor-pointer rounded-xl md:h-[420px] border border-red-200 
             hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-white"
onClick={() =>
  navigate(
    `/plot/${slugify(job.city)}/${slugify(job.plot_type)}/${slugify(job.locality)}/${slugify(job.title)}-${job.id}`
  )
}>

    
      
      {/* Image Carousel */}
      <div className="relative w-full group">
        <div className="relative w-full overflow-hidden rounded-t-md" ref={emblaRef}>
          <div className="flex h-[150px] sm:h-[200px] w-full">
          <img
    src={getOptimizedUrl(coverImage, 600, 400)}
      alt={job?.title || "Property"}
      className="w-full h-full object-cover"
      loading="lazy"
      decoding="async"
      draggable={false}
    />
          </div>

          {/* Carousel Controls */}
          <button
            aria-label="Prev"
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-gray-800 bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-full z-10 opacity-0 group-hover:opacity-100 transition"
            onClick={(e) => { e.stopPropagation(); scrollPrev(); }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            aria-label="Next"
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-gray-800 bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-full z-10 opacity-0 group-hover:opacity-100 transition"
            onClick={(e) => { e.stopPropagation(); scrollNext(); }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="absolute top-2 left-2 bg-yellow-400 text-green-600 text-xs font-semibold px-3 py-1 rounded flex items-center gap-2 ml-2">
          <MdVerified size={14} /> VERIFIED
        </div>

        <div className="absolute top-2 right-2 flex gap-1 sm:gap-2 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={handleToggleSave}
            disabled={loading}
            className="w-7 h-7 sm:h-8 sm:w-8"
          >
            {saved ? <Heart size={16} fill="red" stroke="red" /> : <Heart size={16} />}
          </Button>
          <Button
            onClick={handleCopyLink}
            variant="outline"
            size="icon"
            className="w-7 h-7 sm:h-8 sm:w-8"
          >
            <Share2 size={12} />
          </Button>
        </div>
      </div>

      <div className="flex-1  px-4 pb-4 pt-3 sm:p-4 sm:pt-3 flex flex-col justify-between w-full">

         <CardHeader className="hidden sm:block p-0 space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-y-1 sm:gap-x-3">
            <CardTitle className="text-base sm:text-lg md:text-lg  font-semibold truncate sm:whitespace-normal">
              
              {plotTitleWords.slice(0, 2).join(" ") + (plotTitleWords.length > 4 ? "..." : "")}
            </CardTitle>
            <p className="text-green-700 text-base sm:text-xl font-semibold mb-[2px]">
              {priceDisplay}
            </p>
          </div>
          <CardDescription className="text-xs sm:text-sm text-gray-600 truncate sm:whitespace-normal">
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
         
        </CardHeader>

                {/* Mobile CardHeader */}
        <CardHeader className="sm:hidden block p-0">
          <div className="flex flex-col justify-between w-full mb-1">
            <CardTitle className="text-base sm:text-lg md:text-xl font-semibold truncate sm:whitespace-normal mb-1">
               {plotTitleWords.slice(0, 4).join(" ") + (plotTitleWords.length > 4 ? "..." : "")}
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm text-gray-600 truncate sm:whitespace-normal mb-1">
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
            <p className="text-green-700 text-base sm:text-xl font-semibold">
              {priceDisplay}
            </p>

            {/* Mobile Plot Info */}
           <div className="flex md:hidden items-center justify-between gap-4 mt-2 mb-2 text-xs sm:text-sm text-gray-700 px-6 bg-gray-100 p-1.5 rounded-lg">
  <div className="flex items-center gap-2">
    <Ruler size={14} className="text-gray-500" />
    <div>
      <p className="font-medium text-black">Plot Area</p>
      <p className="font-normal">{job.area_sqft ? `${job.area_sqft} sq.ft` : "N/A"}</p>
    </div>
  </div>
  <div className="flex items-center gap-2">
    <Compass size={14} className="text-gray-500" />
    <div>
      <p className="font-medium text-black">Facing</p>
      <p className="font-normal">{job.plot_facing || "N/A"}</p>
    </div>
  </div>
</div>

          </div>
        </CardHeader>

        {/* Desktop Plot Info */}
<div className="group relative w-full">
  <div
    className="scroll-container hidden sm:flex px-3 py-3 bg-gray-100 rounded-md mt-0 w-full text-xs md:text-xs lg:text-sm overflow-x-auto scroll-smooth scrollbar-hide"
  >
    <div className="flex items-center gap-4 min-w-max">
      {/* Area */}
      <div className="flex items-center gap-4">
        <Ruler size={16} className="text-gray-500" />
        <div className="leading-tight">
          <p className="font-semibold text-black">Area</p>
          <p className="font-normal">{job.area_sqft ? `${job.area_sqft} sqft` : "N/A"}</p>
        </div>
      </div>

      {/* Transaction */}
      <div className="flex items-center gap-4 border-l border-gray-300 pl-2">
        <MoveHorizontal size={16} className="text-gray-500" />
        <div className="leading-tight">
          <p className="font-semibold text-black">Transaction</p>
          <p className="font-normal">{job.transaction_type || "N/A"}</p>
        </div>
      </div>

      {/* Ownership */}
      <div className="flex items-center gap-4 border-l border-gray-300 pl-3">
        <Compass size={16} className="text-gray-500" />
        <div className="leading-tight">
          <p className="font-semibold text-black">Ownership</p>
          <p className="font-normal">{job.plot_ownership || "N/A"}</p>
        </div>
      </div>
    </div>
  </div>

{/* Scroll Left Button */}
<button
  onClick={(e) => {
    e.stopPropagation();
    document.querySelector(".scroll-container")?.scrollBy({ left: -150, behavior: "smooth" });
  }}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-500/80 hover:bg-gray-600 text-white shadow-md px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition"
>
  ‹
</button>

{/* Scroll Right Button */}
<button
  onClick={(e) => {
    e.stopPropagation();
    document.querySelector(".scroll-container")?.scrollBy({ left: 150, behavior: "smooth" });
  }}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-500/80 hover:bg-gray-600 text-white shadow-md px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition"
>
  ›
</button>

</div>
        {/* Seller Info */}
        <CardContent className="p-0 mt-1 flex flex-wrap justify-between items-center gap-2 border-t pt-3 w-full" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {job.user_logo ? (
              <img src={job.user_logo} alt={job.user_name || "Seller"} className="w-8 h-8 rounded-full object-cover border" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-blue-300 flex items-center justify-center text-xs text-black uppercase">
                {job.user_name ? job.user_name[0] : "N/A"}
              </div>
            )}
            <div className="text-left flex-1 min-w-0">
              <p className="text-black font-semibold text-[15px] leading-tight truncate">
                {job.user_name || "Unknown Seller"}
              </p>
              <p className="text-gray-600 font-normal text-sm truncate">
                {job.posted_by || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <ApplyJobDrawerWithPrice
              job={job}
              fetchJob={fnJob}
              applied={!!job?.applications?.find((ap) => ap.candidate_id === job?.user_id)}
              onSuccess={() => console.log("success")}
              className="text-xs  sm:text-sm "
              variant="compact"
            />
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export default HotDealCard;