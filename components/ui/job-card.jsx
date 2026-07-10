"use client";

/* eslint-disable react/prop-types */
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Ruler, MoveHorizontal, LayoutGrid,
  Heart, MapPin, Sparkles,
  Radar,
  RadarIcon,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@/lib/navigation";
import useFetch from "@/hooks/use-fetch";
import { deleteJob } from "@/services/property";
import { useUser } from "@/lib/clerk";
import { useCallback, useMemo, useState } from "react";
import { MdVerified } from "react-icons/md";
import useSavedJobs from "@/hooks/useSavedJobs";
import { ApplyJobDrawer } from "./apply-job";
import { TOP_AGENT_IDS, AGENT_MAP } from "@/data/TopBrokers";
import React from "react";

const JobCard = ({
  job,
  index = 0,
  savedInit = false,
  fn: fnJob,
  onjobAction = () => {},
  showDelete = false,
}) => {
  const navigate = useNavigate();
  const { saved, toggleSave, loading } = useSavedJobs(job.id, savedInit);
  const { user } = useUser();
  const { fn: fnDelete } = useFetch(deleteJob, { job_id: job.id });
  const [showDeleteModal, setShowDeleteModal] = useState(false);

const getOptimizedUrl = (url) => {
  if (!url) {
    return "https://res.cloudinary.com/dz6qkksvj/image/upload/v1754157510/no-image-symbol-missing-available-icon-gallery-vector-45703245_tqcg0l.jpg";
  }

  const isCloudinary = url.includes("res.cloudinary.com");

  // Already optimized Cloudinary URL
  if (isCloudinary) {
    return url;
  }

  return `https://res.cloudinary.com/dz6qkksvj/image/fetch/f_auto,q_auto,w_600,c_fill,dpr_auto/${encodeURIComponent(url)}`;
};




  const handleDelete = useCallback(async () => {
    await fnDelete();
    onjobAction();
  }, [fnDelete, onjobAction]);

  const handleToggleSave = useCallback(async () => {
    const wasSaved = saved;
    await toggleSave();
    if (wasSaved && onjobAction) onjobAction(job.id);
  }, [saved, toggleSave, onjobAction, job.id]);

const slugify = useCallback((text) => {
  return text
    ?.toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "na";
}, []);



const coverImage =
  job.cover_image ||
  "https://placehold.co/600x400?text=No+Photo+Available";



  const highlightsOrNearby = useMemo(() => {
    const key = Array.isArray(job.highlights) && job.highlights.length > 0 ? "highlights" : "nearby";
    const data = job[key];
    return Array.isArray(data) && data.length > 0 ? data.slice(0, 2) : [];
  }, [job.highlights, job.nearby]);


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
}, [job?.min_price, job?.max_price, job?.price]);;

   const perSqftRate = useMemo(() => {
    if (job.per_sqft_price) return `Starts @ ₹ ${Number(job.per_sqft_price).toLocaleString("en-IN")}/sq.ft.`;
    if (job.price && job.area_sqft) {
      const rate = Math.round(job.price / job.area_sqft);
      return `Avg. Price ₹ ${rate.toLocaleString("en-IN")}/sq.ft.`;
    }
    return "Price on Request";
  }, [job.per_sqft_price, job.price, job.area_sqft]);

  const hasValidPrice = useMemo(() => {
  const min = job?.min_price || job?.price;
  return Number(min) > 0;
}, [job?.min_price, job?.price]);

const isTopAgent = TOP_AGENT_IDS.includes(job?.user_id);
const agent = AGENT_MAP[job?.user_id];

  return (
 <Card
  className={`flex flex-col
    lg:flex-row
    lg:items-start
    overflow-hidden
    shadow-md
    hover:shadow-xl
    transition
    duration-300
    mb-6
    relative
    ${job.is_project ? "border-[#808286] border-[3px]" : ""}`}
>
      {/* Image Carousel */}
<div
  className="
    relative
    w-full
    aspect-[16/9]

    lg:w-[40%]
    lg:aspect-[4/3]

    xl:w-[38%]
    flex-shrink-0
  "
>
  <div className="relative w-full h-full overflow-hidden rounded-md group">
          {/* Save & Share Buttons - Mobile Only */}
<div className="absolute top-2 right-2 flex gap-1 z-10 md:hidden">
  <Button
    variant="outline"
    size="icon"
    onClick={(e) => { e.stopPropagation(); handleToggleSave(); }}
    disabled={loading}
    className="w-7 h-7 sm:h-9 sm:w-9"
  >
    {saved ? <Heart size={14} fill="red" stroke="red" /> : <Heart size={14} />}
  </Button>
</div>
<div className="w-full h-full">
  <div className="relative w-full h-full overflow-hidden bg-gray-100">

  {/* Lightweight Loader */}
<div
  className="
    absolute inset-0
    flex flex-col items-center justify-center
    overflow-hidden

    bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f8f8f8_35%,_#ececec_100%)]

    z-0
  "
>

  {/* Premium Animated Glow */}
  <div
    className="
      absolute
      w-72 h-72
      rounded-full
      bg-black/[0.03]
      blur-3xl
      animate-pulse
    "
  />

  {/* Floating Gradient Blob */}
  <div
    className="
      absolute
      w-40 h-40
      rounded-full
      bg-white/40
      blur-2xl
      top-10 left-10
      animate-[float_6s_ease-in-out_infinite]
    "
  />

  {/* Shimmer Overlay */}
  <div className="absolute inset-0 overflow-hidden">

    <div
      className="
        absolute inset-0
        -translate-x-full
        animate-[shimmer_2.5s_infinite]

        bg-gradient-to-r
        from-transparent
        via-white/50
        to-transparent
      "
    />

  </div>

  {/* Glass Loader */}
  <div
    className="
      relative z-10

      flex flex-col items-center justify-center

      px-6 py-5
      rounded-3xl

      bg-white/40
      backdrop-blur-xl

      border border-white/50

      shadow-[0_8px_40px_rgba(0,0,0,0.06)]
    "
  >

    {/* Spinner */}
    <div className="relative flex items-center justify-center">

      {/* Outer Ring */}
      <div
        className="
          w-14 h-14
          rounded-full
          border-[3px]
          border-gray-300/70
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

      {/* Center Dot */}
      <div
        className="
          absolute
          w-2.5 h-2.5
          rounded-full
          bg-black
        "
      />

    </div>

    {/* Text */}
    <div className="mt-5 text-center">

      <p
        className="
          text-sm
          font-semibold
          text-gray-800
          tracking-wide
        "
      >
        Loading Property
      </p>

      <p
        className="
          text-xs
          text-gray-500
          mt-1
        "
      >
        Optimizing high quality image...
      </p>

    </div>

  </div>

</div>

  {/* Main Image */}
<img
  src={getOptimizedUrl(coverImage)}
  alt={job?.title || "Property"}
  loading={index < 2 ? "eager" : "lazy"}
  fetchpriority={index < 1 ? "high" : "auto"}
  decoding="async"
  width="600"
  height="400"
  draggable={false}
  onLoad={(e) => {
    const loader = e.currentTarget.previousElementSibling;

    if (loader) {
      loader.style.opacity = "0";

      setTimeout(() => {
        loader.style.display = "none";
      }, 200);
    }
  }}
  onError={(e) => {
    e.currentTarget.src =
      "https://placehold.co/600x400?text=No+Photo";
  }}
  className="
    relative z-10
    w-full h-full
    object-cover
    transition-all duration-500
    hover:scale-[1.03]
  "
/>
 
</div>

</div>
             <div className="absolute top-2 left-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-1 z-10">
          <MdVerified size={14} /> PLOTPATTA VERIFIED
        </div>
        </div>

      
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 p-4 flex flex-col justify-between cursor-pointer" onClick={() =>
  navigate(
    `/plot/${slugify(job.city)}/${slugify(job.plot_type)}/${slugify(job.locality)}/${slugify(job.title)}-${job.id}`
  )
}>
      <CardHeader className="p-0 space-y-0">
  <CardTitle className="font-semibold text-base sm:text-lg md:text-xl truncate mb-0">
    {job.title}
  </CardTitle>
  <CardDescription className="text-xs sm:text-sm text-gray-600">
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

<p className="text-green-700 text-base sm:text-xl font-bold">
  {(job.is_project && hasValidPrice)
    ? `${priceDisplay} onwards`
    : priceDisplay}
</p>




</CardHeader>


        {/* Save/Delete */}
        <div className="hidden absolute top-4 right-4 md:flex gap-2" onClick={(e) => e.stopPropagation()}>
          {showDelete ? (
            <>
              <Button variant="destructive" size="sm" onClick={() => setShowDeleteModal(true)}>Delete</Button>
              <Link to={`/edit-plot/${job.id}`}><Button variant="outline" size="sm">Edit</Button></Link>
              <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
                <DialogContent>
                  <DialogHeader><DialogTitle>Are you sure?</DialogTitle></DialogHeader>
                  <p>This will permanently delete this property.</p>
                  <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                    <Button variant="destructive" onClick={handleDelete}>Confirm Delete</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          ) : (
            <Button variant="outline" size="icon" onClick={handleToggleSave} disabled={loading}>
              {saved ? <Heart size={20} fill="red" stroke="red" /> : <Heart size={20} />}
            </Button>
          )}
        </div>

        {/* Plot Info */}
    {job.is_project || job.is_project ? (
  // Show something else
  <div className="hidden md:flex bg-gray-100 p-3 px-6 rounded-lg mt-2 gap-4 justify-between w-full text-sm">
    {[
      {
        icon: <Ruler size={18} className="text-gray-500" />,
        label: "Size starts at",
        value: job.area_sqft ? `${job.area_sqft} sq.ft` : "N/A",
      },
      {
        icon: <MoveHorizontal size={18} className="text-gray-500" />,
        label: "Road Width",
        value: job.road_width ? `${job.road_width}` : "N/A",
      },
      {
        icon: <BadgeCheck size={18} className="text-gray-500" />,
        label: "Approved by",
        value: job.authority_body ? `${job.authority_body}` : "N/A",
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
          <p className="font-semibold text-black">{item.label}</p>
          <p className="font-normal text-gray-800">{item.value}</p>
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
        value: job.area_sqft ? `${job.area_sqft} sq.ft` : "N/A",
      },
      {
        icon: <MoveHorizontal size={18} className="text-gray-500" />,
        label: "Road Width",
        value: job.road_width ? `${job.road_width}` : "N/A",
      },
      {
        icon: <BadgeCheck size={18} className="text-gray-500" />,
        label: "Approved by",
        value: job.authority_body ? `${job.authority_body}` : "N/A",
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
           <p className="font-semibold text-black">{item.label}</p>
          <p className="font-normal text-gray-800">{item.value}</p>
        </div>
      </div>
    ))}
  </div>
)}


{/* Plot Info - Mobile */}

 {job.is_project || job.is_project ? (
  // Show something else
<div className="flex md:hidden items-center gap-3 mt-4 text-xs sm:text-sm text-gray-700 px-4 bg-gray-100 p-3 rounded-lg overflow-x-auto whitespace-nowrap">
  {/* Plot Size */}
  <div className="flex items-center gap-2 flex-shrink-0 min-w-[120px]">
    <Ruler size={16} className="text-gray-500" />
    <div>
      <p className="text-gray-900 font-semibold leading-tight">Size starts at</p>
      <p className="font-medium">{job.area_sqft ? `${job.area_sqft} sq.ft` : "N/A"}</p>
    </div>
  </div>

  {/* Ownership */}
  <div className="flex items-center gap-2 flex-shrink-0 min-w-[120px]">
    <MoveHorizontal size={16} className="text-gray-500" />
    <div>
      <p className="text-gray-900 font-semibold leading-tight">Ownership</p>
      <p className="font-medium">{job.plot_ownership ? `${job.plot_ownership}` : "N/A"}</p>
    </div>
  </div>

  {/* Approved By */}
  <div className="flex items-center gap-2 flex-shrink-0 min-w-[120px]">
    <LayoutGrid size={16} className="text-gray-500" />
    <div>
      <p className="text-gray-900 font-semibold leading-tight">Approved by</p>
      <p className="font-medium">{job.authority_body || "N/A"}</p>
    </div>
  </div>
</div>

) : (
  // Default layout
<div className="flex md:hidden items-center gap-3 mt-4 text-xs sm:text-sm text-gray-700 px-4 bg-gray-100 p-3 rounded-lg overflow-x-auto whitespace-nowrap">
  {/* Plot Area */}
  <div className="flex items-center gap-2 flex-shrink-0 min-w-[120px]">
    <Ruler size={16} className="text-gray-500" />
    <div>
      <p className="text-gray-900 font-semibold">Plot Area</p>
      <p className="font-medium">{job.area_sqft ? `${job.area_sqft} sq.ft` : "N/A"}</p>
    </div>
  </div>

  {/* Road Width */}
  <div className="flex items-center gap-2 flex-shrink-0 min-w-[120px]">
    <MoveHorizontal size={16} className="text-gray-500" />
    <div>
      <p className="text-gray-900 font-semibold">Road Width</p>
      <p className="font-medium">{job.road_width ? `${job.road_width}` : "N/A"}</p>
    </div>
  </div>

  {/* Open Sides */}
  <div className="flex items-center gap-2 flex-shrink-0 min-w-[120px]">
    <LayoutGrid size={16} className="text-gray-500" />
    <div>
      <p className="text-gray-900 font-semibold">Open Sides</p>
      <p className="font-medium">{job.open_sides || "N/A"}</p>
    </div>
  </div>
</div>

)}

        {/* Highlights */}
     <div className={`${highlightsOrNearby.length ? 'flex' : 'hidden'} items-center mt-4 text-sm gap-2 overflow-x-auto whitespace-nowrap`}>

    <>
      <RadarIcon className="w-4 h-4 text-blue-500 flex-shrink-0" />
      <span className="font-semibold text-black flex-shrink-0">Nearby:</span>
    </>

  {highlightsOrNearby.length > 0 ? (
    highlightsOrNearby.map((item, i) => (
      <span key={i} className="bg-gray-100 text-black px-3 py-1 rounded-md text-xs sm:text-sm inline-block flex-shrink-0">
        {item}
      </span>
    ))
  ) : (
    <span className="text-gray-500 text-xs">N/A</span>
  )}
</div>




        {/* Footer */}
   <CardContent
  className="p-0 mt-4 flex flex-wrap justify-between items-center gap-3 border-t pt-4 w-full"
  onClick={(e) => e.stopPropagation()}
>
  <div className="flex items-center gap-3 flex-1 min-w-0">

    {/* 🔥 TOP AGENT UI */}
    {isTopAgent ? (
      <div className="flex items-center gap-3 w-full bg-gradient-to-r from-yellow-100 to-yellow-50 border border-yellow-300 rounded-xl p-2">
        
        {/* Profile */}
        {job?.user_image ? (
          <img
            src={job?.user_image}
            alt={job.user_name}
            className="w-10 h-10 rounded-full object-cover border-2 border-yellow-400"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold text-white">
            {job?.user_name?.[0] || "T"}
          </div>
        )}

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-black font-semibold text-[15px] truncate flex items-center gap-1">
            {job?.user_name || "Top Agent"}
            <span className="text-yellow-600 text-xs font-medium">⭐ Top Agent</span>
          </p>
          <p className="text-gray-600 text-xs truncate">
            Verified • High Response Rate
          </p>
        </div>
      </div>
    ) : (
      <>
        {/* 👇 NORMAL UI */}
        {job?.user_image ? (
          <img
            src={job?.user_image}
            alt={job.user_name || "Seller"}
            className="w-9 h-9 rounded-full object-contain border bg-white"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-blue-300 flex items-center justify-center text-xs font-semibold text-black uppercase">
            {job?.user_name?.[0] || "N"}
          </div>
        )}

        <div className="text-left flex-1 min-w-0">
          <p className="text-black font-semibold text-[16px] leading-tight truncate">
            {job?.user_name || "Unknown Seller"}
          </p>
          <p className="text-gray-600 font-normal text-sm mt-1 truncate">
            {job?.posted_by || "N/A"}
          </p>
        </div>
      </>
    )}
  </div>

  {/* Apply Button */}
  <div className="flex items-center gap-2 flex-shrink-0">
    <ApplyJobDrawer
      job={job}
      user={user}
      fetchJob={fnJob}
      applied={!!job?.applications?.find(
        (ap) => ap.candidate_id === user?.id
      )}
      className="text-xs px-3 py-1.5 sm:text-sm sm:px-4 sm:py-2"
    />
  </div>
</CardContent>

      </div>
    </Card>
  );
};

export default React.memo(JobCard);




