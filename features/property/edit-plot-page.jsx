"use client";

import { useParams, useNavigate } from "@/components/shared/navigation";
import { useEffect, useRef, useState } from "react";
import { useUser, useAuth } from "@/components/shared/clerk";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import inrWords from 'inr-words';
import imageCompression from "browser-image-compression";
import MdEditor from 'react-markdown-editor-lite';
import ReactMarkdown from 'react-markdown';
import 'react-markdown-editor-lite/lib/index.css';
import { z } from "zod";
import { BarLoader } from "react-spinners";
import Modal from "react-modal";
import { loadGoogleMapsScript } from "@/data/loadGoogleMaps";

import { getSingle, updateProperty } from "@/services/property";
import {
  cityOptions,
  plotOwnershipOptions,
  plotTypeOptions,
  authorityBodyOptions,
  isGatedOptions,
  roadWidthOptions,
  roleOptions,
  nearbyOptions,
  amenityOptions,
  possesion_statusOptions
} from "@/data/selectoptions";


import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Select from "react-select";
import AutocompleteInput from "@/components/shared/AutocompleteInput";
import { Loader } from "@googlemaps/js-api-loader";


const sitePlanItemSchema = z.object({
  area: z.string(),
  price: z.string()
});

const AREA_CONVERSION = {
  sqft: 1,
  sqyd: 9,
  sqm: 10.7639,
};

const LENGTH_CONVERSION_TO_FEET = {
  ft: 1,
  yd: 3,
  m: 3.28084,
};

const convertToWebP = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();
      img.src = reader.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return reject("Canvas context not available");

        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (!blob) return reject("WebP conversion failed");

            const webpFile = new File([blob], file.name.replace(/\.[^.]+$/, ".webp"), {
              type: "image/webp",
              lastModified: Date.now(),
            });

            resolve(webpFile);
          },
          "image/webp",
          0.8
        );
      };
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};


const schema = z.object({
  plot_type: z.string().min(1, { message: "Project type is required" }).optional(),
  title: z.string().min(1, { message: "Project title is required" }).optional(),
  user_name: z.string().min(1, { message: "Builder name is required" }).optional(),
 city: z
  .string()
  .min(1, { message: "City is required" })
  .transform((val) => val.toLowerCase()),

locality: z
  .string()
  .min(1, { message: "Locality is required" })
  .transform((val) => val.toLowerCase()),

  plot_desc: z.string().min(10, { message: "Project description is required" }).optional(),

  area_sqft: z.coerce.number({
    required_error: "Plot area (sqft) is required",
    invalid_type_error: "Plot area must be a number",
  }).optional(),

  price: z.coerce.number({
    required_error: "Price is required",
    invalid_type_error: "Price must be a valid number",
  }).optional(),

  plot_length: z.coerce.number({
    required_error: "Plot length is required",
    invalid_type_error: "Plot length must be a number",
  }).optional(),

  plot_width: z.coerce.number({
    required_error: "Plot width is required",
    invalid_type_error: "Plot width must be a number",
  }).optional(),

  road_width: z.string().min(1, { message: "Road width is required" }).optional(),

  project_size: z.coerce.number({
    required_error: "Project size is required",
    invalid_type_error: "Project size must be a number",
  }).optional(),

  no_ofplots: z.coerce.number({
    required_error: "Number of plots is required",
    invalid_type_error: "Number of plots must be a number",
  }).optional(),

  site_plan_data: z.array(sitePlanItemSchema).min(1, {
    message: "At least one site plan entry is required",
  }).optional(),

  rera_id: z.string().min(1, { message: "RERA ID is required" }).optional(),
  possesion_status: z.string().min(1, { message: "Possession status is required" }).optional(),
  plot_ownership: z.string().min(1, { message: "Project ownership is required" }).optional(),
  authority_body: z.string().min(1, { message: "Authority body is required" }).optional(),

  is_gated: z.boolean().optional(),
  is_featuredproject: z.boolean().optional(),
  is_citytopproject: z.boolean().optional(),

  new_images: z.any().optional(),

  highlights: z.string().min(1, { message: "Highlights are required" }).optional(),

  amenities: z.array(z.string()).min(1, {
    message: "At least one amenity is required",
  }).optional(),

  nearby: z.array(z.string()).min(1, {
    message: "At least one nearby location is required",
  }).optional(),
});


const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
    control,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const [loadingJob, setLoadingJob] = useState(true);
  const [jobData, setJobData] = useState(null);
  const [existingImages, setExistingImages] = useState([]);


  const [formattedPrice, setFormattedPrice] = useState("");
  const [priceInWords, setPriceInWords] = useState("");

  const [SitepriceInWords, setSitepriceInWords] = useState({})

  const [lengthUnit, setLengthUnit] = useState("ft");
  const [widthUnit, setWidthUnit] = useState("ft");

  const [existingDocs, setExistingDocs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [imageToDeleteIndex, setImageToDeleteIndex] = useState(null);
  const [confirmImageDeleteOpen, setConfirmImageDeleteOpen] = useState(false);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [sitePreviewUrl, setSitePreviewUrl] = useState(""); // for showing preview
  const [sitePlanImage, setSitePlanImage] = useState(null); // for storing file





  const handleImageChange = async (e) => {


    const files = Array.from(e.target.files);
    const compressedWebPs = [];
    const previewUrls = [];

    for (const file of files) {
      try {
        // Skip large files early (e.g., 15MB+ originals)
        if (file.size > 15 * 1024 * 1024) {
          console.warn(`${file.name} is too large to process.`);
          continue;
        }

        // Compress image before conversion
        const compressed = await imageCompression(file, {
          maxSizeMB: 1, // target max 1MB
          maxWidthOrHeight: 1024,
          useWebWorker: true,
        });

        // Convert to WebP format
        const webpFile = await convertToWebP(compressed);

        // Optional: Skip if still too big after WebP
        if (webpFile.size > 10 * 1024 * 1024) {
          console.warn(`${webpFile.name} is still too large (>10MB) after conversion.`);
          continue;
        }

        // Preview and state update
        const previewUrl = URL.createObjectURL(webpFile);
        compressedWebPs.push(webpFile);
        previewUrls.push(previewUrl);
      } catch (err) {
        console.error("Failed to compress/convert:", err);
      }
    }

    setSelectedFiles((prev) => [...prev, ...compressedWebPs]); // ✅ stores compressed WebP files

    setPreviewUrls((prev) => [...prev, ...previewUrls]);
  };




  const handleRemoveImage = (index) => {
    const updatedImages = [...selectedFiles];
    const updatedPreviews = [...previewUrls];

    updatedImages.splice(index, 1);
    URL.revokeObjectURL(updatedPreviews[index]); // Clean up memory
    updatedPreviews.splice(index, 1);
    setSelectedFiles(updatedImages);
    setPreviewUrls(updatedPreviews);
  };











  const fetchJob = async () => {
    try {
      setLoadingJob(true);
      const token = await getToken({ template: "supabase" });
      const data = await getSingle(token, { job_id: id });


      if (user?.id === data.user_id) {

        setJobData(data);
        setExistingImages(data.images || []);
        setSitePreviewUrl(data.site_plan_image);
        setExistingDocs(data.verification_docs || []);
        reset(data);


      } else {
        alert("Unauthorized");
        navigate("/");
      }
    } catch (err) {
      console.error("Fetch job failed:", err);
    } finally {
      setLoadingJob(false);
    }
  };

  useEffect(() => {
    if (isLoaded && id) fetchJob();
    setStep(1);
  }, [isLoaded, id]);


  const [areaUnit, setAreaUnit] = useState("sqft");
  const [calculatedArea, setCalculatedArea] = useState(null);
  const [areaMismatch, setAreaMismatch] = useState(false);
  const enteredArea = watch("area_sqft");
  const length = watch("plot_length");
  const width = watch("plot_width");



  useEffect(() => {
    // Convert entered area to sqft
    if (enteredArea && areaUnit) {
      const converted = parseFloat(enteredArea) * AREA_CONVERSION[areaUnit];
      setCalculatedArea(converted);
    } else {
      setCalculatedArea(null);
    }
  }, [enteredArea, areaUnit]);

  useEffect(() => {
    // Check if entered L × W matches entered area (optional UX)
    if (length && width && calculatedArea) {
      const lw = length * width;
      setAreaMismatch(Math.abs(lw - calculatedArea) > 50); // Allow 50 sqft error margin
    } else {
      setAreaMismatch(false);
    }
  }, [length, width, calculatedArea]);

  function formatIndianNumber(number) {
    return new Intl.NumberFormat("en-IN").format(number);
  }


  const convertToINRWords = (num) => {
    if (!num || isNaN(num)) return "";
    return inrWords(num); // Will return e.g., "Twenty Five Lakh Rupees Only"
  };

const handleSiteImageChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  try {
    const compressedFile = await imageCompression(file, {
      maxSizeMB: 1,
      maxWidthOrHeight: 1200,
      useWebWorker: true,
    });

    const webpFile = await new Promise((resolve, reject) => {
      const img = new Image();
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const reader = new FileReader();

      reader.onload = (ev) => {
        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          canvas.toBlob(
            (blob) => {
              if (blob) {
                const webp = new File([blob], file.name.replace(/\.\w+$/, ".webp"), {
                  type: "image/webp",
                  lastModified: Date.now(),
                });
                resolve(webp);
              } else {
                reject(new Error("Canvas toBlob failed"));
              }
            },
            "image/webp",
            0.8
          );
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };

      reader.onerror = reject;
      reader.readAsDataURL(compressedFile);
    });

    setSitePlanImage(webpFile);
    setSitePreviewUrl(URL.createObjectURL(webpFile));
  } catch (error) {
    console.error("Error compressing/converting image:", error);
  }
};


  const handleRemoveSiteImage = () => {
    setSitePlanImage(null);
    setSitePreviewUrl(null);
  };

  const [isUpdating, setIsUpdating] = useState(false);


  const onSubmit = async (formData) => {
    setIsUpdating(true); // Start loader

    const areaInSqft =
      parseFloat(formData.area_sqft) * AREA_CONVERSION[areaUnit];

    const normalizedLength =
      parseFloat(formData.plot_length) * LENGTH_CONVERSION_TO_FEET[lengthUnit];

    const normalizedWidth =
      parseFloat(formData.plot_width) * LENGTH_CONVERSION_TO_FEET[widthUnit];

    try {
      const token = await getToken({ template: "supabase" });
      const payload = {
        ...formData,
        user_id: user.id,
        area_sqft: areaInSqft,
        plot_width: normalizedWidth,
        plot_length: normalizedLength,
        images: existingImages,
        site_plan_image: sitePreviewUrl,
        new_site_plan_image: sitePlanImage,
        cover_image: existingImages?.[0] || null,
        new_images: selectedFiles,
        verification_docs: existingDocs,
        new_verification_docs: newDocs?.length ? Array.from(newDocs) : [],
      };

      await updateProperty(token, id, payload);
      alert("Information updated Successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Update failed");
    } finally {
      setIsUpdating(false); // Stop loader
    }
  };



  const isCityTop = watch("is_citytopproject");
  const isFeatured = watch("is_featuredproject");




  const { fields, append, remove } = useFieldArray({
    control,
    name: "site_plan_data",
  });

  useEffect(() => {
    if (length && width && calculatedArea) {
      const convertedLength = length * LENGTH_CONVERSION_TO_FEET[lengthUnit];
      const convertedWidth = width * LENGTH_CONVERSION_TO_FEET[widthUnit];

      const lwSqft = convertedLength * convertedWidth;

      setAreaMismatch(Math.abs(lwSqft - calculatedArea) > 50); // allow 50 sqft margin
    } else {
      setAreaMismatch(false);
    }
  }, [length, width, calculatedArea, lengthUnit, widthUnit]);


          const [localities, setLocalities] = useState([]);
          const [selectedLocality, setSelectedLocality] = useState("");
          const [manual, setManual] = useState(false);
          const [search, setSearch] = useState("");
          // const [selectedLocality, setSelectedLocality] = useState("");
          const [showSuggestions, setShowSuggestions] = useState(false);
        
          const filtered = localities.filter((loc) =>
            loc.locality.toLowerCase().includes(search.toLowerCase())
          );
        
          const handleSelect = (loc) => {
            setSelectedLocality(loc.locality);
            setSearch(loc.locality);
            setShowSuggestions(false);
          };
        
        useEffect(() => {
          async function fetchLocalities() {
            try {
              const response = await fetch("/api/localities");
              const data = await response.json();
              setLocalities(data);
            } catch (error) {
              console.error("Error fetching localities:", error);
            }
          }
          fetchLocalities();
        }, []);



  const openModal = (index) => {
    setModalImageIndex(index);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);
  const prevImage = () => setModalImageIndex((prev) => (prev - 1 + existingImages.length) % existingImages.length);
  const nextImage = () => setModalImageIndex((prev) => (prev + 1) % existingImages.length);

const [newDocs, setNewDocs] = useState([]);



// Handle new uploads
const handleDocChange = (e) => {
  const files = Array.from(e.target.files);
  const validFiles = [];

  files.forEach((file) => {
    if (file.size <= 15 * 1024 * 1024) {
      validFiles.push(file);
    } else {
      alert(`"${file.name}" is too large. Max 15MB.`);
    }
  });

  setNewDocs((prev) => [...prev, ...validFiles]);
};

// Remove existing doc
const removeExistingDoc = (index) => {
  setExistingDocs((prev) => prev.filter((_, i) => i !== index));
};

// Remove new doc
const removeNewDoc = (index) => {
  setNewDocs((prev) => prev.filter((_, i) => i !== index));
};



  if (!isLoaded || loadingJob)
    return <BarLoader width="100%" color="#36d7b7" />;

  return (
    <div className="mt-20 pt-5 mb-10 relative container min-h-screen">
      <h1 className="text-green-700 dark:gradient-title font-extrabold text-3xl sm:text-5xl text-center pb-8">
        Edit Property Details
      </h1>
      <div className="w-full mb-6">
        <div className="flex items-center justify-between text-sm font-semibold text-gray-500 mb-1">
          <span>Step {step} of 3</span>
          <span>
            {["Overview", "Specs", "Media", "Review"][step - 1]}
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-green-600 h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 p-4">

        {/* Form Fields Same As Before... */}
        {step === 1 && (
          <>
            <div className="mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 border-b border-purple-200 pb-2">
                Property Overview
              </h1>
            </div>
            {(!getValues("is_citytopproject") || !getValues("is_featuredproject")) && (
              <div>
                <label className="block font-semibold text-sm mb-1">You are a</label>
                <Controller
                  name="posted_by"
                  control={control}
                  render={({ field }) => (
                    <Select
                      options={roleOptions}
                      value={roleOptions.find((opt) => opt.value === field.value)}
                      onChange={(opt) => field.onChange(opt?.value)}
                      placeholder="You are a"
                    />
                  )}
                />
                {errors.posted_by && (
                  <p className="text-red-500">{errors.posted_by.message}</p>
                )}
              </div>
            )}


   

            <div>
              <label className="block font-semibold text-base mb-4 ">
                What kind of Property is it?
              </label>
              <Controller
                name="plot_type"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-3">
                    {plotTypeOptions.map((option) => {
                      const isSelected = field.value === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => field.onChange(option.value)}
                          className={`px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-200
                          ${isSelected
                              ? "bg-blue-100 text-black border-blue-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-blue-50"
                            }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              {errors.plot_type && (
                <p className="text-red-500 text-sm mt-2">{errors.plot_type.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="title" className="block font-semibold text-sm mb-1">
                Project title
              </label>
              <Input
                id="title"
                placeholder="Project title"
                {...register("title")}
              />
            </div>

     {/* Builder Name */}

            <div>
              <label
                htmlFor="user_name"
                className="block font-semibold text-sm mb-1"
              >
                Builder name
              </label>
              <Input
                id="user_name"
                type="text"
                placeholder="Name of the builder"
                {...register("user_name")} // ← no valueAsNumber
              />
            </div>

            {/* City */}
            <div>
              <label className="block font-semibold text-sm mb-1">City</label>
              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <Select
                    options={cityOptions}
                    value={cityOptions.find((opt) => opt.value === field.value)}
                    onChange={(opt) => field.onChange(opt?.value)}
                    placeholder="City"
                  />
                )}
              />
              {errors.city && <p className="text-red-500">{errors.city.message}</p>}

            </div>

       <div>
  <label htmlFor="locality" className="block mb-2 font-semibold">
    Select Locality
  </label>

  <Controller
  name="locality"
  control={control}
  rules={{ required: "Locality is required" }}
  render={({ field }) => {
    const selectedCity = watch("city");

    // Filter by both city & search text
    const filtered = localities.filter(
      (loc) =>
        (!selectedCity || loc.city === selectedCity) &&
        loc.locality.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (loc) => {
      field.onChange(loc.locality);
      setSearch(loc.locality);
      setShowSuggestions(false);
    };

    return (
      <>
        {!manual ? (
          <div className="relative">
            <input
              id="locality"
              type="text"
              className="border rounded p-2 w-full"
              placeholder={
                selectedCity
                  ? `Search locality in ${selectedCity}...`
                  : "Select city first"
              }
              value={search || field.value || ""}
              onChange={(e) => {
                setSearch(e.target.value);
                field.onChange(e.target.value);
                setShowSuggestions(true);
              }}
              disabled={!selectedCity}
            />

            {showSuggestions && search && (
              <ul className="absolute bg-white border w-full rounded mt-1 max-h-40 overflow-y-auto shadow-md z-10">
                {filtered.length > 0 ? (
                  filtered.map((loc) => (
                    <li
                      key={loc.locality}
                      onClick={() => handleSelect(loc)}
                      className="p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {loc.locality}
                    </li>
                  ))
                ) : (
                  <li className="p-2 text-gray-500">No results</li>
                )}
              </ul>
            )}
          </div>
        ) : (
          <div className="relative mt-2">
            <input
              type="text"
              className="block w-full border border-gray-300 rounded px-3 py-2 text-sm pr-10"
              placeholder="Type your locality"
              value={field.value || ""}
              onChange={(e) => field.onChange(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setManual(false)}
              className="absolute right-2 top-2 text-gray-500 hover:text-red-500 text-sm"
              title="Close manual input"
            >
              ✖
            </button>
          </div>
        )}

        {!manual && (
          <p
            className="text-sm text-blue-600 mt-2 cursor-pointer hover:underline"
            onClick={() => setManual(true)}
          >
            Didn’t find your locality? Click here to type manually.
          </p>
        )}

        {errors.locality && (
          <p className="text-red-500 text-sm">{errors.locality.message}</p>
        )}
      </>
    );
  }}
/>

</div>


            


            <div>
           <label
                htmlFor="google_maplink"
                className="block font-semibold text-sm mb-1"
              >
                Paste the Google Maps link of your property here
              </label>
              <Input
              id="google_maplink"
                type="text"
                placeholder="Google Maps link of your property"
                {...register("google_maplink")} // ← no valueAsNumber
              />
            </div>



            {/* Description */}
            <div>
              <label htmlFor="plot_desc" className="block font-semibold text-sm mb-1">
                Property Description
              </label>
              <Textarea {...register("plot_desc")} placeholder="Plot Description" />
              {errors.plot_desc && <p className="text-red-500">{errors.plot_desc.message}</p>}
            </div>
            <div className="flex justify-end">
              <Button type="button" onClick={() => setStep(2)}>Next</Button>
            </div>
          </>
        )}

        {step === 2 && (

          <>
            <div className="mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 border-b border-purple-200 pb-2">
                Ownership & Specifications
              </h1>
            </div>


            <div>
              <label htmlFor="area_sqft" className="block font-semibold text-sm mb-1">
                {(isCityTop && isFeatured) ? "Base Plot Area" : "Plot Area"}
              </label>


              <div className="flex items-center gap-3">
                <input
                  id="area_sqft"
                  type="number"
                  placeholder="e.g. 4500"
                  {...register("area_sqft", { required: "Area is required" })}
                  className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
                />
                <select
                  className="border border-gray-300 rounded-md px-2 py-2 text-sm"
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value)}
                >
                  <option value="sqft">sqft</option>
                  <option value="sqyd">sq. yd</option>
                  <option value="sqm">sq. meter</option>
                </select>
              </div>
              {errors.area_sqft && (
                <p className="text-red-500 text-sm">{errors.area_sqft.message}</p>
              )}
              {calculatedArea && (
                <p className="text-sm text-gray-600 mt-1">
                  🔢 Calculated Area: <strong>{Math.round(calculatedArea)} sqft</strong>
                </p>
              )}
              {areaMismatch && (
                <p className="text-red-500 text-sm">
                  ⚠️ Entered area doesn't match length × width calculated area.
                </p>
              )}
            </div>

            {/* Length and Width */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Length</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="e.g. 60"
                    {...register("plot_length", { valueAsNumber: true })}
                    className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
                  />
                  <select
                    value={lengthUnit}
                    onChange={(e) => setLengthUnit(e.target.value)}
                    className="border border-gray-300 rounded px-2 py-2 text-sm"
                  >
                    <option value="ft">ft</option>
                    <option value="yd">yd</option>
                    <option value="m">meter</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Width</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="e.g. 30"
                    {...register("plot_width", { valueAsNumber: true })}
                    className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
                  />
                  <select
                    value={widthUnit}
                    onChange={(e) => setWidthUnit(e.target.value)}
                    className="border border-gray-300 rounded px-2 py-2 text-sm"
                  >
                    <option value="ft">ft</option>
                    <option value="yd">yd</option>
                    <option value="m">meter</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="area_sqft" className="block font-semibold text-sm mb-1">
                {(isCityTop && isFeatured) ? " Base Plot Price (₹)" : " Plot Price (₹)"}
              </label>
              <input
                id="price"
                type="number"
                placeholder="e.g. 2500000"
                required
                className="border p-2 rounded w-full"

                {...register("price", {
                  onChange: (e) => {
                    const val = parseInt(e.target.value, 10);
                    setFormattedPrice(formatIndianNumber(val));
                    setPriceInWords(convertToINRWords(val));
                  },
                })}
              />


              {formattedPrice && (
                <p className="text-sm text-gray-600 mt-1">
                  <strong>Formatted:</strong> ₹{formattedPrice}
                </p>
              )}

              {priceInWords && (
                <p className="text-sm text-gray-600">
                  <strong>In Words:</strong> {priceInWords}
                </p>
              )}
              {/* Hidden actual number input to register */}

              {errors.price && (
                <p className="text-red-500 text-sm">{errors.price.message}</p>
              )}
            </div>

            {getValues("is_citytopproject") && getValues("is_featuredproject") && (


              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4">Other Plots Available in Project</h3>

                {fields.map((item, index) => (
                  <div
                    key={item.id}
                    className="border border-gray-300 rounded-xl p-5 mb-6 shadow-sm bg-white relative"
                  >
                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Plot Area Field */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Plot Area <span className="text-gray-400">(e.g. 1000 sqft)</span>
                        </label>
                        <input
                          {...register(`site_plan_data.${index}.area`)}
                          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="e.g. 1000 sqft"
                        />
                        {errors.site_plan_data?.[index]?.area && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.site_plan_data[index].area.message}
                          </p>
                        )}
                      </div>

                      {/* Price Field */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Price <span className="text-gray-400">(e.g. ₹12,00,000)</span>
                        </label>
                        <input
                          type="text"
                          {...register(`site_plan_data.${index}.price`)}
                          placeholder="e.g. ₹12,00,000"
                          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.site_plan_data?.[index]?.price && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.site_plan_data[index].price.message}
                          </p>
                        )}
                        {SitepriceInWords[index] && (
                          <p className="text-sm text-gray-600 mt-1 italic">
                            In words: {SitepriceInWords[index]}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="absolute top-3 right-3 text-red-500 hover:text-red-600 text-xl font-semibold"
                      title="Remove plot"
                    >
                      ✕
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => append({ area: "", price: "" })}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  <span>+ Add Plot</span>
                </button>
              </div>
            )}




            {getValues("is_citytopproject") && getValues("is_featuredproject") && (
              <div>
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-1">
                    No. of Plots in Project
                  </label>
                  <input
                    {...register("no_ofplots")}
                    type="number"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. 120"
                  />
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-bold text-gray-900 mb-1">
                    Total Project Area (in sq.ft only)
                  </label>
                  <input
                    {...register("project_size")}
                    type="number"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. 1000 sqft"
                  />
                </div>
              </div>
            )}



            <div>
              <label className="block font-semibold text-sm mb-1">Road width</label>
              <Controller
                name="road_width"
                control={control}
                render={({ field }) => (
                  <Select
                    options={roadWidthOptions}
                    placeholder="Select Road Width"
                    value={roadWidthOptions.find((opt) => opt.value === field.value) || null}
                    onChange={(selected) => field.onChange(selected?.value)}
                    isClearable
                  />
                )}
              />

              {errors.road_width && (
                <p className="text-red-500 text-sm">{errors.road_width.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="rera_id" className="block font-semibold text-sm mb-1">
                RERA ID
              </label>
              <Input
                id="rera_id"
                placeholder="RERA Registration ID "
                {...register("rera_id")}
              />
            </div>

            <div>
              <label className="block font-semibold text-sm mb-4 ">
                Possesion status:
              </label>
              <Controller
                name="possesion_status"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-3">
                    {possesion_statusOptions.map((option) => {
                      const isSelected = field.value === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => field.onChange(option.value)}
                          className={`px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-200
                  ${isSelected
                              ? "bg-blue-100 text-black border-blue-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-blue-50"
                            }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              {errors.possesion_status && (
                <p className="text-red-500 text-sm mt-2">{errors.possesion_status.message}</p>
              )}
            </div>

            <div>
              <label className="block font-semibold text-base mb-4 ">
                Ownership Type:
              </label>
              <Controller
                name="plot_ownership"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-3">
                    {plotOwnershipOptions.map((option) => {
                      const isSelected = field.value === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => field.onChange(option.value)}
                          className={`px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-200
                              ${isSelected
                              ? "bg-blue-100 text-black border-blue-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-blue-50"
                            }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              {errors.plot_ownership && (
                <p className="text-red-500 text-sm mt-2">{errors.plot_ownership.message}</p>
              )}
            </div>

            {/* authority_body */}
            <div>
              <label className="block font-semibold text-sm mb-4 ">
                Approving Authority Body:
              </label>
              <Controller
                name="authority_body"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-3">
                    {authorityBodyOptions.map((option) => {
                      const isSelected = field.value === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => field.onChange(option.value)}
                          className={`px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-200
                              ${isSelected
                              ? "bg-blue-100 text-black border-blue-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-blue-50"
                            }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              {errors.authority_body && (
                <p className="text-red-500 text-sm mt-2">{errors.authority_body.message}</p>
              )}
            </div>


            <div className="flex justify-between">
              <Button type="button" onClick={() => setStep(1)}>Back</Button>
              <Button type="button" onClick={() => setStep(3)}>Next</Button>
            </div>
          </>
        )}

        {step === 3 && (
          <>

            {/* Is Gated */}
            <div>
              <label className="font-semibold mt-4">Is this Gated Society?</label>
              <Controller
                name="is_gated"
                control={control}
                render={({ field }) => {
                  const selectedOption = isGatedOptions.find(
                    (opt) => opt.value === field.value
                  );

                  return (
                    <>
                      <Select
                        options={isGatedOptions}
                        value={selectedOption || null}
                        onChange={(opt) => field.onChange(opt?.value)}
                        placeholder="Is it Gated?"
                      />

                    </>
                  );
                }}
              />
              {errors.is_gated && (
                <p className="text-red-500">{errors.is_gated.message}</p>
              )}
            </div>


            <Controller
              name="highlights"
              control={control}
              defaultValue=""
              render={({ field }) => {
                const safeValue = typeof field.value === "string" ? field.value : "";

                return (
                  <div>
                    <label className="font-semibold mb-2 block">Project Highlights</label>
                    <MdEditor
                      value={safeValue}
                      style={{ height: "300px" }}
                      renderHTML={(text) => <ReactMarkdown>{text}</ReactMarkdown>}
                      onChange={({ text }) => field.onChange(text)}
                      placeholder={"Write highlights in points, e.g.:\n- Near Highway\n- 24x7 Water Supply"}
                    />
                    {errors.highlights && (
                      <p className="text-red-500 text-sm mt-2">{errors.highlights.message}</p>
                    )}
                  </div>
                );
              }}
            />

            <Controller
              name="amenities"
              control={control}
              render={({ field }) => (
                <div>
                  <label className="font-semibold mb-2 block">Amenities</label>
                  <Select
                    isMulti
                    placeholder="Select amenities"
                    options={amenityOptions}
                    value={amenityOptions.filter((opt) => field.value?.includes(opt.value))}
                    onChange={(selected) =>
                      field.onChange(selected.map((opt) => opt.value))
                    }
                  />
                  <div className="mt-2 flex gap-2 flex-wrap">
                    {(field.value || []).map((item, i) => {
                      const icon = amenityOptions.find((opt) => opt.value === item)?.icon || "🏠";
                      return (
                        <div
                          key={i}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full flex items-center gap-2"
                          title={item}
                        >
                          <span>{icon}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = field.value.filter((_, index) => index !== i);
                              field.onChange(updated);
                            }}
                            className="text-red-500"
                          >
                            &times;
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            />
            <div>
              <label className="block font-semibold mb-1">Site Plan Image</label>

              {/* Preview */}
              {sitePreviewUrl && (
                <div className="mb-4">
                  <img
                    src={sitePreviewUrl}
                    alt="Site Plan Preview"
                    className="max-w-sm w-full border rounded-lg shadow"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveSiteImage}
                    className="mt-2 px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Remove Image
                  </button>
                </div>
              )}

              {/* File Input */}
              <input
                type="file"
                {...register("site_plan_image")}
                accept="image/*"
                onChange={handleSiteImageChange}
                className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
  <label className="block font-semibold text-sm mb-1">
    Upload Project Brochure
  </label>
  <Input
    type="file"
    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
    multiple
    onChange={handleDocChange}
  />

  {/* Existing Docs */}
  {existingDocs.length > 0 && (
    <div className="mt-3 grid grid-cols-2 gap-4">
      {existingDocs.map((doc, idx) => {
        const isImage = /\.(jpg|jpeg|png|gif)$/i.test(doc);
        const isPDF = /\.pdf$/i.test(doc);

        return (
          <div key={idx} className="border rounded p-2 relative">
            {isImage ? (
              <img src={doc} alt={`Doc ${idx}`} className="w-full h-32 object-cover" />
            ) : isPDF ? (
              <div className="flex flex-col items-center py-4">
                <span className="text-red-500 text-4xl">📄</span>
                <span className="text-xs">PDF</span>
              </div>
            ) : (
              <div className="flex flex-col items-center py-4">
                <span className="text-blue-500 text-4xl">📄</span>
                <span className="text-xs">Document</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => removeExistingDoc(idx)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  )}

  {/* New Docs */}
  {newDocs.length > 0 && (
    <div className="mt-3 grid grid-cols-2 gap-4">
      {newDocs.map((file, idx) => {
        const isImage = /\.(jpg|jpeg|png|gif)$/i.test(file.name);
        const isPDF = /\.pdf$/i.test(file.name);
        const fileURL = URL.createObjectURL(file);

        return (
          <div key={idx} className="border rounded p-2 relative">
            {isImage ? (
              <img src={fileURL} alt={`New Doc ${idx}`} className="w-full h-32 object-cover" />
            ) : isPDF ? (
              <div className="flex flex-col items-center py-4">
                <span className="text-red-500 text-4xl">📄</span>
                <span className="text-xs">PDF</span>
              </div>
            ) : (
              <div className="flex flex-col items-center py-4">
                <span className="text-blue-500 text-4xl">📄</span>
                <span className="text-xs">Document</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => removeNewDoc(idx)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  )}
</div>



            <Controller
              name="nearby"
              control={control}
              render={({ field }) => (
                <div>
                  <label className="font-semibold mb-2 block">Nearby Places</label>
                  <Select
                    isMulti
                    placeholder="Select nearby landmarks"
                    options={nearbyOptions}
                    value={nearbyOptions.filter((opt) => field.value?.includes(opt.value))}
                    onChange={(selected) =>
                      field.onChange(selected.map((opt) => opt.value))
                    }
                  />
                  <div className="mt-2 flex gap-2 flex-wrap">
                    {(field.value || []).map((item, i) => {
                      const icon = nearbyOptions.find((opt) => opt.value === item)?.icon || "📍";
                      return (
                        <div
                          key={i}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center gap-2"
                          title={item}
                        >
                          <span>{icon}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = field.value.filter((_, index) => index !== i);
                              field.onChange(updated);
                            }}
                            className="text-red-500"
                          >
                            &times;
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            />







            {/* Existing Images with Delete + Modal View */}
            {existingImages.length > 0 && (
              <div>
                <p className="font-semibold mb-2">Existing Images:</p>
                <div className="flex flex-wrap gap-4">
                  {existingImages.map((img, idx) => (
                    <div key={idx} className="relative group">
                      <img
                        src={img}
                        onClick={() => openModal(idx)}
                        className="w-32 h-20 object-cover rounded cursor-pointer"
                      />
                      <button
                        type="button"
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 py-1 text-xs"
                        onClick={() => {
                          setImageToDeleteIndex(idx);
                          setConfirmImageDeleteOpen(true);
                        }}
                      >
                        ✕
                      </button>

                    </div>
                  ))}
                </div>
              </div>
            )}
            <div>
              <label className="font-semibold block mb-1">Upload New Images</label>
              <input
                type="file"
                {...register("new_images")}
                multiple
                accept="image/*"
                onChange={(e) => {
                  handleImageChange(e);
                }}
              />
            </div>

            <div className="flex flex-wrap gap-3 mt-4">
              {previewUrls.map((url, index) => (
                <div key={index} className="relative">
                  <img src={url} alt={`preview-${index}`} className="w-32 h-32 object-cover rounded" />
                  <button
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-0 right-0 bg-red-500 text-white text-xs px-2 py-1 rounded-bl"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>



            <div className="flex justify-between">
              <Button type="button" onClick={() => setStep(2)}>Back</Button>
           
            </div>
            <Button type="submit" className="mt-4">
              Update
            </Button>
          </>

        )}

        {isUpdating && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
              <svg className="animate-spin h-8 w-8 text-blue-600 mb-2" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              <p className="text-sm text-gray-700">Updating information...</p>
            </div>
          </div>
        )}



        {/* Modal Image Viewer */}
        <Modal
          isOpen={modalOpen}
          onRequestClose={closeModal}
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90 z-50"
          overlayClassName="fixed inset-0 bg-black bg-opacity-70"
        >
          <div className="relative w-full max-w-4xl p-4 bg-gray-900 rounded-lg shadow-lg">
            {/* Large image display */}
            <div className="relative">
              <img
                src={existingImages[modalImageIndex]}
                alt="Preview"
                className="w-full max-h-[70vh] object-contain rounded-lg border border-gray-700"
              />

              {/* Prev/Next buttons */}
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full p-2"
              >
                ❮
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full p-2"
              >
                ❯
              </button>

              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-2 right-2 text-white text-xl bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Thumbnail preview below */}
            <div className="mt-4 flex justify-center gap-2 overflow-x-auto">
              {existingImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumb ${idx + 1}`}
                  onClick={() => setModalImageIndex(idx)}
                  className={`w-20 h-16 object-cover border-2 rounded cursor-pointer ${idx === modalImageIndex ? "border-purple-500" : "border-gray-600"
                    }`}
                />
              ))}
            </div>
          </div>
        </Modal>
        {/* Confirm Delete Image Modal */}
        <Modal
          isOpen={confirmImageDeleteOpen}
          onRequestClose={() => setConfirmImageDeleteOpen(false)}
          className="fixed inset-0 flex items-center justify-center z-50"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50"
        >
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">Delete Image</h2>
            <p className="text-gray-700 mb-6">Are you sure you want to delete this image?</p>
            <div className="flex justify-end gap-4">
              <button
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
                onClick={() => setConfirmImageDeleteOpen(false)}
              >
                Cancel
              </button>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                onClick={() => {
                  setExistingImages((prev) => prev.filter((_, i) => i !== imageToDeleteIndex));
                  setConfirmImageDeleteOpen(false);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
        {/* Submit */}

      </form>
    </div>
  );
};

export default EditJob;









