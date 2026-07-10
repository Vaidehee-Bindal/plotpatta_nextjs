"use client";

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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@/lib/navigation";
import useFetch from "@/hooks/use-fetch";
import { deleteJob } from "@/services/property";
import { useUser } from "@/lib/clerk";
import { useCallback, useMemo, useState } from "react";
import { MdVerified } from "react-icons/md";

const DashboardJobCard = ({
  job,
  savedInit = false,
  fn: fnJob,
  onjobAction = () => {},
  showDelete = false,
}) => {
  const { user } = useUser();

  const { fn: fnDelete } = useFetch(deleteJob, { job_id: job.id });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
    const navigate = useNavigate();

      const slugify = useCallback((text) => (
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
  ), []);

  const handleDelete = async () => {
    await fnDelete();
    onjobAction();
  };

  const getOptimizedUrl = (url) => {
  if (!url?.includes("/upload/")) return url;

  return url.replace(
    "/upload/",
    "/upload/f_auto,q_auto,w_900/"
  );
};



const images =
  Array.isArray(job.images) && job.images.length > 0
    ? job.images
    : ["https://placehold.co/600x400?text=No+Photo+Available"];

    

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
    <Card className="flex flex-col md:flex-row overflow-hidden shadow-md hover:shadow-xl transition duration-300 mb-6 relative">
      {/* Image Carousel */}
      <div className="relative w-full md:w-[40%] md:h-[250px]">
        <div
          className="relative w-full overflow-hidden rounded-md group"
        
        >
      {/* Property Image */}
<div className="relative w-full h-[200px] sm:h-[250px] md:h-[270px] w-full">
  <div className="relative w-full overflow-hidden rounded-md">
    <img
      src={getOptimizedUrl(images?.[0])}
      alt={job.title || "Property"}
      loading="lazy"
      fetchpriority="auto"
      decoding="async"
      width="900"
      height="600"
      draggable={false}
      className="
        w-full
        h-[200px]
        sm:h-[250px]
        md:h-[270px]
        object-cover
        transition-transform duration-500
        hover:scale-105
      "
      onError={(e) => {
        e.currentTarget.src =
          "https://placehold.co/600x400?text=No+Photo";
      }}
    />
  </div>

  <div className="absolute top-2 left-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-1 z-10">
    <MdVerified size={14} /> RERA VERIFIED
  </div>
</div>
        </div>

        <div className="absolute top-2 left-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded flex items-center gap-1 z-10">
          <MdVerified size={14} /> RERA VERIFIED
        </div>
      </div>

      {/* Right Side Content */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <CardHeader className="p-0 space-y-1">
          <div className="flex-1">
          <CardTitle className="text-base sm:text-lg md:text-xl font-semibold truncate sm:whitespace-normal">

    {job.title} 
   
</CardTitle>

            <CardDescription className="!hidden md:!block text-xs sm:text-sm text-gray-600 line-clamp-2">
   In {job.locality || "No description provided."}, {job.city}
            </CardDescription>
          </div>

          <div className="flex flex-col sm:flex-col items-start w-full mt-2">
            <div className="flex flex-wrap sm:block items-baseline gap-x-2">
           <p className="text-green-700 text-base sm:text-xl font-bold">
  {(job.is_citytopproject || job.is_featuredproject)
    ? `${priceDisplay} onwards`
    : priceDisplay}
</p>
            </div>
          </div>
        </CardHeader>

        {/* Plot Details */}
         {job.is_citytopproject || job.is_featuredproject ? (
  // Show something else
  <div className="hidden md:flex bg-gray-100 p-3 px-6 rounded-lg mt-2 gap-4 justify-between w-full text-sm">
    {[
      {
        icon: <Ruler size={18} className="text-gray-500" />,
        label: "Sizes begin at",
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
            <span className="font-mono text-gray-800">{job.id}</span>

   {typeof job.application_count !== "undefined" && (
  <>
    <span className="text-gray-400">|</span>
    <span className="px-2 py-1 rounded-sm bg-blue-100 text-blue-700 text-xs font-semibold">
      {job.application_count}{" "}
      {job.application_count === 1 ? "Enquiry" : "Enquiries"}
    </span>
  </>
)}

            <span className="text-gray-400">|</span>
            <span
              className={`px-2 py-1 rounded-sm text-xs font-semibold ${
                job.verification_status === "Verified"
                  ? "bg-green-100 text-green-700"
                  : job.verification_status === "Pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : job.verification_status === "Rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {job.verification_status || "Unknown"}
            </span>
          </div>

          <div  className="flex gap-2 justify-start md:justify-end flex-wrap mt-2 md:mt-0"  >
           
           <Button
  variant="secondary"
  size="sm"
  onClick={() =>
    navigate(
      `/plot/${slugify(job.city)}/${slugify(job.plot_type)}/${slugify(job.locality)}/${slugify(job.title)}-${job.id}`
    )
  }
>
  Preview
</Button>
         
         {job.is_citytopproject || job.is_featuredproject ? (
  <Link to={`/edit-plot/${job.id}`}>
    <Button variant="outline" size="sm">
      Edit
    </Button>
  </Link>
) : (
  <Link to={`/edit-plotinfo/${job.id}`}>
    <Button variant="outline" size="sm">
      Edit
    </Button>
  </Link>
)}

            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowDeleteModal(true)}
            >
              Delete
            </Button>
          </div>
        </div>

        <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you sure?</DialogTitle>
            </DialogHeader>
            <p>This will permanently delete this property.</p>
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDelete}>
                Confirm Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Card>
  );
};

export default DashboardJobCard;





