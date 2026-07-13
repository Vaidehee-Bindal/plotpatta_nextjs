"use client";

import { addNewJob } from "@/services/property";
import MdEditor from 'react-markdown-editor-lite';
import ReactMarkdown from 'react-markdown';
import 'react-markdown-editor-lite/lib/index.css';
import { Button } from "@/components/ui/button";
import Select from "react-select";
import { X } from "lucide-react";
import useSubscription from "@/hooks/useSubscription";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ToWords } from "to-words";
import useFetch from "@/hooks/use-fetch";
import { useUser } from "@/components/shared/clerk";
import numWords from "num-words";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState } from "react";
import imageCompression from "browser-image-compression";
import { Controller, useForm } from "react-hook-form";
import { BarLoader } from "react-spinners";
import { z } from "zod";
import { loadGoogleMapsScript } from "@/data/loadGoogleMaps";

import {
  cityOptions,
  plotTypeOptions,
  plotOwnershipOptions,
  authorityBodyOptions,
  Opensides_Options,
  roadWidthOptions,
  TransactionType_Options,
  nearbyOptions,
  roleOptions,
  amenityOptions,
  isGatedOptions,
  facingOptions,



} from "@/data/selectoptions";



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


const step1Schema = z.object({
  plot_type: z.string().min(1, { message: "Plot type is required" }),
  posted_by: z.string().min(1, { message: "Required" }),
 city: z
  .string()
  .min(1, { message: "City is required" })
  .transform((val) => val.toLowerCase()),

locality: z
  .string()
  .min(1, { message: "Locality is required" })
  .transform((val) => val.toLowerCase()),
  // society: z.string().min(1, { message: "Society name is required" }),
  plot_desc: z.string().min(10, { message: "Plot description is required" }),
});


const step2Schema = z.object({
area_sqft: z.coerce.number({
  required_error: "Plot area (sqft) is required",
  invalid_type_error: "Plot area must be a number",
}).min(1, { message: "Plot area must be greater than 0" }),

  plot_facing: z.string().min(1, { message: "Select a Facing of your plot" }),

  plot_length: z.any().optional(),
  plot_width:  z.any().optional(),

  price: z.coerce.number({
    required_error: "Price is required",
    invalid_type_error: "Price must be a valid number",
  }),
open_sides: z.coerce.number().optional(),


  road_width: z.string().min(1, { message: "Road width is required" }),
    is_gated: z.boolean({
    required_error: "Please select if the plot is in gated society",
  }),

  is_cornerproperty: z.boolean({
    required_error: "Please select if the plot is corner plot",
  }),
  boundary_wall: z.boolean({
    required_error: "Please select if the plot has boundary walls",
  }),

});


const step3Schema = z.object({
  rera_id: z.string().optional(),
  plot_ownership: z.string().min(1, { message: "Plot ownership is required" }),
  authority_body: z.string().min(1, { message: "Authority body is required" }),
  transaction_type:z.string().min(1, { message: "Transaction type is required" }),
});


const step4Schema = z.object({


  verification_docs: z.any().optional(),
  images: z.any().refine(
    (val) => Array.isArray(val) && val.length > 0,
    { message: "Please upload at least one image" }
  ),

  highlights: z.string().min(1, { message: "Highlights are required" }),

amenities: z.array(z.string()).optional(),

  nearby: z.array(z.string(), {
    required_error: "Nearby places are required",
  }).min(1, { message: "At least one nearby location is required" }),
});


const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema).merge(step4Schema);

const PostJob = () => {

  const { user, isLoaded } = useUser();
  const {
  subscription,
  userData,
  loading: subscriptionLoading,
} = useSubscription();
  const [showPopup, setShowPopup] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [selectedDocs, setSelectedDocs] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]); // for project images
  const [lengthUnit, setLengthUnit] = useState("ft");
  const [widthUnit, setWidthUnit] = useState("ft");
  const [step, setStep] = useState(1);
  const [formattedPrice, setFormattedPrice] = useState("");
  const [priceInWords, setPriceInWords] = useState("");
  const [location, setLocation] = useState({ lat: 26.9124, lng: 75.7873 }); // Default Jaipur
  const [localities, setLocalities] = useState([]);

  const [areaUnit, setAreaUnit] = useState("sqft");

  const convertArea = (value, from, to) => {
  if (!value) return "";

  let sqftValue;

  // Convert to sqft first
  if (from === "sqyd") sqftValue = value * 9;
  else if (from === "sqm") sqftValue = value * 10.7639;
  else sqftValue = value;

  // Convert from sqft to target
  if (to === "sqyd") return (sqftValue / 9).toFixed(2);
  if (to === "sqm") return (sqftValue / 10.7639).toFixed(2);

  return Math.round(sqftValue);
};


  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues, 
    trigger,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      plot_desc: "",
      area_sqft: "",
      is_gated: true,
      boundary_wall:false,
      is_cornerproperty:false,
      road_width: "",
    google_maplink:"",
      user_name: "",
      contact_number:"",
      city: "",
      plot_ownership: "",
      plot_type: "",
      authority_body: "",
      price: "",
      open_sides:1,
      rera_id: "",
      locality: "",
      society: "",
      posted_by: "",
      transaction_type:"",
      highlights: "",
      nearby: [],
      images: [],
      verification_docs: [],
      amenities: [],
    },
    resolver: zodResolver(fullSchema),
  });


  const [error, setError] = useState("");
  const [manual, setManual] = useState(false);
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);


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

  const toWords = new ToWords({
  localeCode: "en-IN", // Indian numbering system
  converterOptions: {
    currency: true,
    ignoreDecimal: true,
    ignoreZeroCurrency: true,
  },
});


const handlePriceChange = (e) => {
  const rawValue = e.target.value.replace(/,/g, "");
  const number = parseInt(rawValue);

  if (!isNaN(number)) {
    const withCommas = number.toLocaleString("en-IN"); 
    setFormattedPrice(withCommas);
    setValue("price", rawValue);
    setPriceInWords(toWords.convert(number) + ""); // ✅ Correct output
  } else {
    setFormattedPrice("");
    setPriceInWords("");
    setValue("price", "");
  }
};

const handleDocChange = (e) => {
  const files = Array.from(e.target.files);
  const maxSize = 5 * 1024 * 1024; // 5MB

  const validFiles = [];

  files.forEach((file) => {

    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      setError("Only JPG, JPEG and PNG images are allowed.");
      return;
    }

    if (file.size > maxSize) {
      setError("File size must be under 5MB.");
      return;
    }

    validFiles.push(file);
  });

  setSelectedDocs((prev) => [...prev, ...validFiles]);

  if (validFiles.length > 0) {
    setError("");
  }
};

const removeFile = (index) => {
  setSelectedDocs((prev) => prev.filter((_, i) => i !== index));
};


  const {
    loading: loadingCreateJob,
    error: errorCreateJob,
    data: dataCreateJob,
    fn: fnCreateJob,
  } = useFetch(addNewJob);

  useEffect(() => {
    if (errorCreateJob) {
      alert("Failed to create job. Please try again."); // Or use a toast
    }
  }, [errorCreateJob]);


  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src*="maps.googleapis.com"]'
    );
    if (!existingScript) {
      loadGoogleMapsScript(process.env.NEXT_PUBLIC_GOOGLE_API_KEY);
    }
  }, []);

  const validateStep = async () => {
    if (step === 1) {
      return await trigger([
        "plot_type",
        "posted_by",
        "city",
        "locality",
        "society",
        "plot_desc"
      ]);
    } else if (step === 2) {
      return await trigger([
        "area_sqft",
        "plot_length",
        "plot_width",
        "price",
        "road_width",
        "open_sides",
        "is_gated",
        "is_cornerproperty",
        "boundary_wall"
      ]);
    } else if (step === 3) {
      return await trigger([
        "rera_id",
        "plot_ownership",
        "transaction_type",
        "authority_body"
      ]);
    } else if (step === 4) {
      return await trigger([
  
        "images",
        "highlights",
        "amenities",
        "nearby",
        "verification_docs",
      
      ]);
    }
    return true;
  };



  const onSubmit = async (formData) => {
     if (!user) return;
const generatedTitle = `${formData.plot_type} plot / land for sale`;
const areaInSqft =
  Math.round(parseFloat(formData.area_sqft) * AREA_CONVERSION[areaUnit]);

    const normalizedLength =
      parseFloat(formData.plot_length) * LENGTH_CONVERSION_TO_FEET[lengthUnit];

    const normalizedWidth =
      parseFloat(formData.plot_width) * LENGTH_CONVERSION_TO_FEET[widthUnit];

      if (subscriptionLoading) {
  return;
}

const usedListings =
  userData?.listings_used || 0;

// Free users get 5 listings
const listingLimit = subscription
  ? subscription?.plans?.max_listings || 5
  : 5;

if (usedListings >= listingLimit) {
  setError("LISTING_LIMIT_REACHED");
  return;
}

    fnCreateJob({
      ...formData,
      user_id: user.id,
      verification_docs: selectedDocs,
      user_name: user.fullName,
      contact_number: user?.primaryPhoneNumber?.phoneNumber || user?.phoneNumbers?.[0]?.phoneNumber ||"",
      title: generatedTitle,
      images: selectedImages,
      cover_image: selectedImages?.[0] || null,
      area_sqft: areaInSqft, // ✅ override normalized value
      plot_width: normalizedWidth,
      plot_length: normalizedLength,
    });
  };


const handleImageChange = async (e) => {
  const files = Array.from(e.target.files);

  const totalCount = selectedImages.length + files.length;
  if (totalCount > 8) {
    setError("You can upload  a maximum of 8 images.");
    return;
  }

  const maxSize = 10 * 1024 * 1024; // 10MB
  const compressedWebPs = [];
  const newPreviews = [];

  for (const file of files) {

    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      setError("Only JPG, JPEG and PNG images are allowed.");
      continue;
    }

    if (file.size > maxSize) {
      setError(`"${file.name}" must be under 10MB.`);
      continue;
    }

    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 1,
        maxWidthOrHeight: 1024,
        useWebWorker: true,
      });

      const webpFile = await convertToWebP(compressed);
      const previewUrl = URL.createObjectURL(webpFile);

      compressedWebPs.push(webpFile);
      newPreviews.push(previewUrl);

    } catch (error) {
      console.error("Image optimization failed:", error);
    }
  }

  if (compressedWebPs.length > 0) {
    setError("");
  }

  const updatedImages = [...selectedImages, ...compressedWebPs];
  const updatedPreviews = [...previewUrls, ...newPreviews];

  setSelectedImages(updatedImages);
  setPreviewUrls(updatedPreviews);
  setValue("images", updatedImages);
};


  useEffect(() => {
    if (areaUnit === "sqft") {
      setLengthUnit("ft");
      setWidthUnit("ft");
    } else if (areaUnit === "sqyd") {
      setLengthUnit("yd");
      setWidthUnit("yd");
    } else if (areaUnit === "sqm") {
      setLengthUnit("m");
      setWidthUnit("m");
    }
  }, [areaUnit]);

  const handleRemoveImage = (index) => {
    const updatedImages = [...selectedImages];
    const updatedPreviews = [...previewUrls];

    updatedImages.splice(index, 1);
    URL.revokeObjectURL(updatedPreviews[index]); // Clean up memory
    updatedPreviews.splice(index, 1);

    setSelectedImages(updatedImages);
    setPreviewUrls(updatedPreviews);
    setValue("images", updatedImages); // Update RHF field
  };


  function numberToIndianWords(num) {
  if (!num) return "";

  const units = [
    "", "Thousand", "Lakh", "Crore", "Arab", "Kharab"
  ];
  const ones = [
    "", "One", "Two", "Three", "Four", "Five",
    "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen",
    "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
  ];
  const tens = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty",
    "Sixty", "Seventy", "Eighty", "Ninety"
  ];

  function convertChunk(n) {
    let str = "";
    if (n > 99) {
      str += ones[Math.floor(n / 100)] + " Hundred ";
      n %= 100;
    }
    if (n > 0) {
      if (n < 20) str += ones[n] + " ";
      else {
        str += tens[Math.floor(n / 10)] + " ";
        if (n % 10) str += ones[n % 10] + " ";
      }
    }
    return str.trim();
  }

  let str = "";
  let i = 0;

  while (num > 0) {
    let chunk = num % 100;
    num = Math.floor(num / 100);
    if (i === 0) {
      str = convertChunk(chunk) + " " + str;
    } else {
      chunk += (num % 10) * 100;
      num = Math.floor(num / 10);
      if (chunk > 0) {
        str = convertChunk(chunk) + " " + units[i] + " " + str;
      }
    }
    i++;
  }

  return str.replace(/\s+/g, " ").trim();
}


  const makeCoverImage = (index) => {
    if (index === 0) return; // Already cover

    const updatedImages = [...selectedImages];
    const updatedPreviews = [...previewUrls];

    // Remove selected image and add it to the start (index 0)
    const [imageToCover] = updatedImages.splice(index, 1);
    const [previewToCover] = updatedPreviews.splice(index, 1);

    updatedImages.unshift(imageToCover);
    updatedPreviews.unshift(previewToCover);

    setSelectedImages(updatedImages);
    setPreviewUrls(updatedPreviews);
    setValue("images", updatedImages); // Sync with React Hook Form
  };

  useEffect(() => {
    if (dataCreateJob) {
      setShowPopup(true);
      reset();

      const timer = setTimeout(() => setShowPopup(false), 3000);

      // Clean up previews
      previewUrls.forEach((url) => URL.revokeObjectURL(url));


      // Clear all state
      setSelectedImages([]);
      setSelectedDocs([]);
      setPreviewUrls([]);
      setFormattedPrice("");
      setPriceInWords("");
      setStep(1);
      setLengthUnit("ft");
      setWidthUnit("ft");

      // Return cleanup function here ⬇️
      return () => clearTimeout(timer);
    }
  }, [dataCreateJob]);



  if (!isLoaded) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }

  return (
    <div className="mt-20 pt-5 mb-10 relative container min-h-screen">
      <h1 className="text-green-700 dark:gradient-title font-extrabold text-3xl sm:text-5xl  text-center pb-8">
        Add a Property
      </h1>
      <div className="w-full mb-6 px-4">
        <div className="flex items-center justify-between text-sm font-semibold text-gray-500 mb-1">
          <span>Step {step} of 4</span>
          <span>
            {["Overview", "Specs", "Media", "Review"][step - 1]}
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden ">
          <div
            className="bg-green-600 h-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6 p-4"
      >
        {/* User Type */}
        {step === 1 && (
          <>
            <div className="mb-2">
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 border-b border-purple-200 pb-2">
                Welcome {user?.firstName ? user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1) : "Guest"}, please fill out some basic details.
              </h1>
            </div>

            <div>
              <label className="block font-semibold text-base mb-4">You are a:</label>
              <Controller
                name="posted_by"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-3">
                    {roleOptions.map((option) => {
                      const isSelected = field.value === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => field.onChange(option.value)}
                          className={`px-5 py-2 rounded-full border text-sm font-semibold transition-colors duration-200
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
              {errors.posted_by && (
                <p className="text-red-500 text-sm mt-2">{errors.posted_by.message}</p>
              )}
            </div>
            <div>
        <label className="block font-semibold text-base mb-4">
  What kind of Property do you have? <span className="text-red-500">*</span>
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
            {/* City */}
            <div>
              <label className="block font-semibold text-sm mb-1">City <span className="text-red-500">*</span></label>
              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <Select
                    options={cityOptions}
                    placeholder="Select City"
                    value={cityOptions.find((opt) => opt.value === field.value) || null}
                    onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                    isClearable
                  />
                )}
              />
              {errors.city && (
                <p className="text-red-500 text-sm">{errors.city.message}</p>
              )}
            </div>

  <div>
<label htmlFor="locality" className="block mb-2 font-semibold">
  Select Locality <span className="text-red-500">*</span>
</label>

  <Controller
    name="locality"
    control={control}
    rules={{ required: "Locality is required" }}
    render={({ field }) => {
      // Get selected city from form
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
                value={search}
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



          


            {/* Society */}
      

            {/* Description */}
            <div>
              <label htmlFor="plot_desc" className="block font-semibold text-sm mb-1">
                Plot Description (Minimum 10 words)
              </label>
              <Textarea
                id="plot_desc"
                placeholder="Detailed description about the plot..."
                {...register("plot_desc")}
              />
              {errors.plot_desc && (
                <p className="text-red-500 text-sm">{errors.plot_desc.message}</p>
              )}
            </div>

            <div className="flex justify-end">
              <Button
                type="button"
                onClick={async () => {
                  const isValid = await validateStep();
                  if (isValid) {
                    setStep(2); // or setStep(step + 1) if step is dynamic
                  }
                }}
              >
                Next
              </Button>
            </div>
          </>
        )}


        {step === 2 && (
          <>
            <div className="mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 border-b border-purple-200 pb-2">
                Plot Specifications
              </h1>
            </div>

            <div>
              <label htmlFor="area_sqft" className="block font-semibold text-sm mb-1">
                Plot Area <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="area_sqft"
                  type="number"
                  step="1"
                  placeholder="e.g. 4500"
                  {...register("area_sqft", { required: "Area is required" })}
                  className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
                />
     <select
  className="border border-gray-300 rounded-md px-2 py-2 text-sm"
  value={areaUnit}
  onChange={(e) => {
    const newUnit = e.target.value;
    const currentValue = getValues("area_sqft");

    if (!currentValue) {
      setAreaUnit(newUnit);
      return;
    }

    const convertedValue = convertArea(
      parseFloat(currentValue),
      areaUnit,
      newUnit
    );

    setValue("area_sqft", Math.round(convertedValue));
    setAreaUnit(newUnit);
  }}
>
  <option value="sqft">sqft</option>
  <option value="sqyd">sq. yd</option>
  <option value="sqm">sq. meter</option>
</select>
              </div>
              {errors.area_sqft && (
                <p className="text-red-500 text-sm">{errors.area_sqft.message}</p>
              )}
            
            </div>

            {/* Length and Width */}
    <div className="grid grid-cols-2 gap-4 mt-4">
  {/* Length */}
  <div>
    <label className="block text-sm font-semibold mb-1">Length (optional)</label>
    <div className="flex items-center gap-2">
      <input
        type="number"
        placeholder="e.g. 60"
        {...register("plot_length", {
          // valueAsNumber: true,
          validate: (val) =>
            val === undefined || val === null || val === "" || val > 0 || "Plot length must be greater than 0",
        })}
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
    {errors.plot_length && (
      <p className="text-red-500 text-sm mt-1">{errors.plot_length.message}</p>
    )}
  </div>

  {/* Width */}
  <div>
    <label className="block text-sm font-semibold mb-1">Width (optional)</label>
    <div className="flex items-center gap-2">
      <input
        type="number"
        placeholder="e.g. 30"
        {...register("plot_width", {
          // valueAsNumber: true,
          validate: (val) =>
            val === undefined || val === null || val === "" || val > 0 || "Plot width must be greater than 0",
        })}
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
    {errors.plot_width && (
      <p className="text-blue-500 text-sm mt-1">{errors.plot_width.message}</p>
    )}
  </div>
</div>


            <div>
              <label htmlFor="price" className="block font-semibold text-sm mb-1">
                Plot Price (₹)
              </label>
              <input
                id="price"
                type="text"
                placeholder="e.g. 25,00,000"
                required
                value={formattedPrice}
                onChange={handlePriceChange}
                className="border p-2 rounded w-full"
              />
              {/* Hidden actual number input to register */}
              <input type="hidden" {...register("price")} />

              {errors.price && (
                <p className="text-red-500 text-sm">{errors.price.message}</p>
              )}

              {priceInWords && (
                <p className="text-sm font-bold text-black mt-1">In words: {priceInWords}</p>
              )}
            </div>

            {/* Road Width */}
            <div>
              <label className="block font-semibold text-sm mb-1">Road width <span className="text-red-500">*</span></label>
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
              <label className="block font-semibold text-sm mb-1">Plot Facing Direction <span className="text-red-500">*</span></label>
              <Controller
                name="plot_facing"
                control={control}
                render={({ field }) => (
                  <Select
                    options={facingOptions}
                    placeholder="Select Plot Facing Direction"
                    value={facingOptions.find((opt) => opt.value === field.value) || null}
                    onChange={(selected) => field.onChange(selected?.value)}
                    isClearable
                  />
                )}
              />
             
            </div>

                   <div>
              <label className="block font-semibold text-sm mb-1">No. of Open Sides <span className="text-red-500">*</span> </label>
              <Controller
                name="open_sides"
                control={control}
                render={({ field }) => (
                  <Select
                    options={Opensides_Options}
                    placeholder="Select No. of Open sides"
                    value={Opensides_Options.find((opt) => opt.value === field.value) || null}
                    onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                    isClearable
                  />
                )}
              />
              {errors.open_sides && (
                <p className="text-red-500 text-sm">{errors.open_sides.message}</p>
              )}
            </div>

              <div>
  <label className="block font-semibold text-sm mb-1">Gated Community Property? <span className="text-red-500">*</span> </label>
  <Controller
    name="is_gated"
    control={control}
    render={({ field }) => (
      <Select
        options={isGatedOptions}
        placeholder="Is it gated?"
        value={isGatedOptions.find(opt => opt.value === field.value) || null}
        onChange={(selected) => field.onChange(selected?.value)}
        isClearable
      />
    )}
  />
  {errors.is_gated && (
    <p className="text-red-500 text-sm">{errors.is_gated.message}</p>
  )}
</div>


  <div>
  <label className="block font-semibold text-sm mb-1">Corner Property? <span className="text-red-500">*</span></label>
  <Controller
    name="is_cornerproperty"
    control={control}
    render={({ field }) => (
      <Select
        options={isGatedOptions}
        placeholder="Is it a corner plot?"
        value={isGatedOptions.find(opt => opt.value === field.value) || null}
        onChange={(selected) => field.onChange(selected?.value)}
        isClearable
      />
    )}
  />
  {errors.is_cornerproperty && (
    <p className="text-red-500 text-sm">{errors.is_cornerproperty.message}</p>
  )}
</div>

 <div>
  <label className="block font-semibold text-sm mb-1">Do you have boundary walls on plot? <span className="text-red-500">*</span></label>
  <Controller
    name="boundary_wall"
    control={control}
    render={({ field }) => (
      <Select
        options={isGatedOptions}
        placeholder="Do you have boundary walls on plot?"
        value={isGatedOptions.find(opt => opt.value === field.value) || null}
        onChange={(selected) => field.onChange(selected?.value)}
        isClearable
      />
    )}
  />
  {errors.boundary_wall && (
    <p className="text-red-500 text-sm">{errors.boundary_wall.message}</p>
  )}
</div>


            <div className="flex justify-between">
              <Button type="button" onClick={() => setStep(1)}>Back</Button>
              <Button
                type="button"
                onClick={async () => {
                  const isValid = await validateStep();
                  if (isValid) {
                    setStep(3); // or setStep(step + 1) if you're using dynamic steps
                  }
                }}
              >
                Next
              </Button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="mb-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 border-b border-purple-200 pb-2">
                Ownership & Legal Information
              </h1>
            </div>
            <div>
            <label htmlFor="rera_id" className="block font-semibold text-sm mb-1">
  RERA ID <span className="text-gray-400 text-xs">(Optional)</span>
</label>
              <Input
                id="rera_id"
                placeholder="RERA Registration ID "
                {...register("rera_id")}
              />
            </div>


            {/* Plot Ownership */}
            <div>
              <label className="block font-semibold text-base mb-4 ">
                Ownership Type: <span className="text-red-500">*</span>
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
                Approving Authority Body: <span className="text-red-500">*</span>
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

              {/* authority_body */}
            <div>
              <label className="block font-semibold text-sm mb-4 ">
               Transaction Type: <span className="text-red-500">*</span>
              </label>
              <Controller
                name="transaction_type"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-3">
                    {TransactionType_Options.map((option) => {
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
              {errors.transaction_type && (
                <p className="text-red-500 text-sm mt-2">{errors.transaction_type.message}</p>
              )}
            </div>




            <div className="flex justify-between">
              <Button type="button" onClick={() => setStep(2)}>Back</Button>
              <Button
                type="button"
                onClick={async () => {
                  const isValid = await validateStep();
                  if (isValid) {
                    setStep(4); // or setStep(step + 1) if you're using dynamic steps
                  }
                }}
              >
                Next
              </Button>
            </div>

          </>
        )}

        {step === 4 && (
          <>

            <div className="mb-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 border-b border-purple-200 pb-2">
                Plot Highlights & Media
              </h1>
            </div>


            <Controller
              name="highlights"
              control={control}
              defaultValue=""
              render={({ field }) => {
                const safeValue = typeof field.value === "string" ? field.value : "";

                return (
                  <div>
                      <label className="font-semibold mb-2 block">Plot Highlights <span className="text-red-500">*</span> </label>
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
                  <label className="font-semibold mb-2 block">
  Amenities <span className="text-gray-400 text-sm">(Optional)</span>
</label>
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

            <Controller
              name="nearby"
              control={control}
              render={({ field }) => (
                <div>
                  <label className="font-semibold mb-2 block">
  Nearby Places <span className="text-red-500">*</span>
</label>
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



<div>
  <label className="block font-semibold text-sm mb-1">
    Upload Plot Photos <span className="text-red-500">*</span>
  </label>

  <p className="text-xs text-gray-500 mb-2">
    Upload plot images (JPG, JPEG, PNG). Maximum <b>8 images</b>. Each image must be under <b>10MB</b>.
  </p>

  <Input
    type="file"
    accept=".jpg,.jpeg,.png"
    disabled={selectedImages.length >= 8}
    multiple
    onChange={handleImageChange}
    className={`${selectedImages.length >= 8 ? "opacity-50 cursor-not-allowed" : ""}`}
  />

  {/* React Hook Form Error */}
  {errors?.images && (
    <p className="text-red-500 text-sm mt-1">{errors.images.message}</p>
  )}

  {/* Custom Validation Error */}
  {error && (
    <p className="text-red-500 text-sm mt-1 bg-red-50 border border-red-200 px-2 py-1 rounded">
      {error}
    </p>
  )}

  {previewUrls.length > 0 && (
    <div className="flex flex-wrap gap-4 mt-4">
      {previewUrls.map((url, index) => (
        <div
          key={index}
          className={`relative w-32 h-32 border-2 rounded overflow-hidden ${
            index === 0 ? "border-blue-500" : "border-gray-300"
          }`}
        >
          <img
            src={url}
            alt={`preview-${index}`}
            className="w-full h-full object-cover"
          />

          {/* Remove Button */}
          <button
            type="button"
            onClick={() => handleRemoveImage(index)}
            className="absolute top-1 right-1 bg-white text-black rounded-full p-1 shadow hover:bg-red-500 hover:text-white"
          >
            <X size={16} />
          </button>

          {/* Cover Photo Button */}
          <button
            type="button"
            onClick={() => makeCoverImage(index)}
            className={`absolute bottom-1 left-1 text-xs px-2 py-1 rounded shadow ${
              index === 0
                ? "bg-blue-500 text-white"
                : "bg-white text-black hover:bg-blue-500 hover:text-white"
            }`}
          >
            {index === 0 ? "Cover Photo" : "Make Cover Photo"}
          </button>
        </div>
      ))}
    </div>
  )}
</div>

       <div>
<label className="block font-semibold text-sm mb-1">
  Upload Site / Layout Plan <span className="text-red-500">*</span>
</label>
<p className="text-xs text-gray-500 mb-2">
  Only JPG, JPEG, or PNG images are allowed. Each image must be under 5MB.
</p>

  <input
    type="file"
    accept=".jpg,.jpeg,.png"
    multiple
    onChange={handleDocChange}
    required
    className="border p-2 rounded w-full"
  />

  {/* Error UI */}
  {error && (
    <p className="text-red-500 text-sm mt-2">{error}</p>
  )}

  {/* Preview */}
  <div className="mt-3 flex flex-wrap gap-3">
    {selectedDocs.map((file, idx) => {
      const isImage = file.type.startsWith("image/");
      return (
        <div
          key={idx}
          className="border p-2 rounded w-32 relative text-center bg-gray-50"
        >
          {isImage ? (
            <img
              src={URL.createObjectURL(file)}
              alt={file.name}
              className="h-20 w-full object-cover rounded"
            />
          ) : (
            <p className="text-sm truncate">{file.name}</p>
          )}

          {/* Remove button */}
          <button
            type="button"
            onClick={() => removeFile(idx)}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
          >
            ×
          </button>
        </div>
      );
    })}
  </div>
</div>

            {/* Submit Button */}
            {errorCreateJob?.message && (
              <p className="text-red-500 text-sm">{errorCreateJob.message}</p>
            )}
            {loadingCreateJob &&      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
              <svg className="animate-spin h-8 w-8 text-blue-600 mb-2" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              <p className="text-sm text-gray-700">Submitting information...</p>
            </div>
          </div>}
            <div className="flex justify-between">
              <Button type="button" onClick={() => setStep(2)}>Back</Button>
            </div>

            <Button
              type="button"
              className="mt-4 w-full"
              onClick={async () => {
                const isValid = await validateStep();
                if (isValid) {
                  handleSubmit(onSubmit)(); // ← manually trigger form submission
                }
              }}
            >
              Submit
            </Button>
{
  error ===
    "LISTING_LIMIT_REACHED" && (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

      <div className="bg-white rounded-3xl shadow-2xl p-6 w-[90%] max-w-md animate-in fade-in zoom-in-95">

        {/* Icon */}
        <div className="w-16 h-16 mx-auto rounded-full bg-red-100 flex items-center justify-center">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"
            />
          </svg>

        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mt-4 text-gray-900">

          Listing Limit Reached

        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600 text-center mt-3 leading-relaxed">

          You have used all listings available in your current subscription plan.

          Upgrade your plan to continue posting more properties and get more leads.

        </p>

        {/* Stats */}
        <div className="bg-gray-50 rounded-xl p-4 mt-5 text-center">

          <p className="text-sm text-gray-500">
            Current Usage
          </p>

          <h3 className="text-2xl font-bold text-indigo-600 mt-1">

            {userData?.listings_used || 0}
            {" / "}
            {subscription?.plans?.max_listings || 0}

          </h3>

        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">

          <Button
            type="button"
            className="flex-1"
            onClick={() =>
              window.location.href =
                "/dashboard?tab=subscription"
            }
          >
            Upgrade Plan
          </Button>

          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={() =>
              setError("")
            }
          >
            Close
          </Button>

        </div>

      </div>
    </div>
)
}
          </>
        )
        }
      </form>

      {showPopup && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full text-center">
            <h2 className="text-2xl font-semibold text-green-600 mb-2">
              Details Submitted!
            </h2>
            <p className="text-gray-700 dark:text-gray-200 mb-4">
              Your details have been successfully submitted and are currently under verification.
              They will be live on the platform within 24 hours.
            </p>
            <Button onClick={() => setShowPopup(false)} className="w-full">
              Okay
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};



export default PostJob;







