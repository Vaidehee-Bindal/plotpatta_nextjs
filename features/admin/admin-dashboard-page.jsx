"use client";

import { addNewJob } from "@/services/property";
import MdEditor from 'react-markdown-editor-lite';
import ReactMarkdown from 'react-markdown';
import 'react-markdown-editor-lite/lib/index.css';
import { Button } from "@/components/ui/button";
import Select from "react-select";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ToWords } from "to-words";
import { Textarea } from "@/components/ui/textarea";
import useFetch from "@/hooks/use-fetch";
import { useUser } from "@/components/shared/clerk";
import numWords from "num-words";
import imageCompression from "browser-image-compression";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { Controller, useForm } from "react-hook-form";
import { useFieldArray } from "react-hook-form";
import { BarLoader } from "react-spinners";
import { z } from "zod";
import {
  cityOptions,
  plotTypeOptions,
  plotOwnershipOptions,
  authorityBodyOptions,
  roadWidthOptions,
  isGatedOptions,
  nearbyOptions,
  amenityOptions,
  possesion_statusOptions
} from "@/data/selectoptions";
import AutocompleteInput from "@/components/shared/AutocompleteInput";
import { loadGoogleMapsScript } from "@/data/loadGoogleMaps";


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


const step1Schema = z.object({
  plot_type: z.string().min(1, { message: "Project type is required" }),
  title: z.string().min(1, { message: "Project Name is required" }),
  user_name: z.string().min(1, { message: "Builder name is required" }),
  google_maplink:z.string().min(1, { message: "Location link is required" }),
  city: z.string().min(1, { message: "City is required" }),
  locality: z.string().min(1, { message: "Locality is required" }),


  plot_desc: z.string().min(10, { message: "Project description is required" }),
});


const step2Schema = z.object({
  area_sqft: z.coerce.number({
    required_error: "Plot area (sqft) is required",
    invalid_type_error: "Plot area must be a number",
  }),

plot_length: z.any().optional(),

plot_width: z.any().optional(),


  price: z.coerce.number({
    required_error: "Price is required",
    invalid_type_error: "Price must be a valid number",
  }),

  posted_by: z.string().optional(),
  road_width: z.string().min(1, { message: "Road width is required" }),

  project_size:z.coerce.number().optional(),

  no_ofplots: z.coerce.number({
    required_error: "Number of plots is required",
    invalid_type_error: "Number of plots must be a number",
  }),

  site_plan_data: z.array(sitePlanItemSchema).optional(),
});


const step3Schema = z.object({
  rera_id: z.string().optional(),
  possesion_status: z.string().min(1, { message: "Possession status is required" }),
  plot_ownership: z.string().min(1, { message: "Project ownership is required" }),
  authority_body: z.string().min(1, { message: "Authority body is required" }),
});


const step4Schema = z.object({
  is_gated: z.boolean({
    required_error: "Please select if the project is gated",
  }),
  is_featuredproject: z.boolean({
    required_error: "Please select if the project is featured",
  }),
  is_citytopproject: z.boolean({
    required_error: "Please select if this is a top city project",
  }),

  images: z.any().refine(
    (val) => Array.isArray(val) && val.length > 0,
    { message: "Please upload at least one image" }
  ),
  verification_docs: z.any().optional(),
  site_plan_image: z.any().refine(
    (val) => val instanceof File || (typeof window !== 'undefined' && val instanceof Blob),
    { message: "Please upload a valid site plan image" }
  ),

  highlights: z.string().min(1, { message: "Highlights are required" }),
  amenities: z.array(z.string(), {
    required_error: "At least one amenity must be selected",
  }).min(1, { message: "At least one amenity is required" }),

  nearby: z.array(z.string(), {
    required_error: "Nearby places are required",
  }).min(1, { message: "At least one nearby location is required" }),
});


const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema).merge(step4Schema);

const AdminDashboard = () => {

  const { user, isLoaded } = useUser();
  const [showPopup, setShowPopup] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]); // for project images
  const [coverIndex, setCoverIndex] = useState(null);
  const [sitePlanPreview, setSitePlanPreview] = useState(null); // for site plan image
  const [lengthUnit, setLengthUnit] = useState("ft");
  const [widthUnit, setWidthUnit] = useState("ft");
  const [step, setStep] = useState(1);
  const [selectedSiteImages, setSelectedSiteImages] = useState(null);
  const [formattedPrice, setFormattedPrice] = useState("");
  const [priceInWords, setPriceInWords] = useState("");
  const [formattedPrices, setFormattedPrices] = useState({});
  const [SitepriceInWords, setSitepriceInWords] = useState({});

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
      road_width: "",
      user_name: "",
      city: "",
      google_maplink:"",
      no_ofplots: "",
      possesion_status: "",
      project_size: "",
      plot_ownership: "",
      plot_type: "",
      authority_body: "",
      price: "",
      rera_id: "",
      locality: "",
      society: "",
      posted_by: "Builder",
      is_featuredproject: false,
      is_project:true,
      highlights: "",
      is_citytopproject: false,
      site_plan_data: [{ area: "", price: "" }],
      nearby: [],
      images: [],
      site_plan_image: "",
      amenities: [],
      verification_docs: [],
    },
    resolver: zodResolver(fullSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "site_plan_data",
  });

  const [areaUnit, setAreaUnit] = useState("sqft");
  const [calculatedArea, setCalculatedArea] = useState(null);
  const [selectedDocs, setSelectedDocs] = useState([]);
  const [areaMismatch, setAreaMismatch] = useState(false);

  const enteredArea = watch("area_sqft");
  const length = watch("plot_length");
  const width = watch("plot_width");
  const [unit, setUnit] = useState("sq.ft"); // current unit selected
const [displayValue, setDisplayValue] = useState(""); // value shown to user



  const conversionToSqft = {
  "sq.ft": 1,
  "sq.yard": 9,
  "sq.meter": 10.7639,
};

const convertToSqft = (value, fromUnit) => {
  return value * conversionToSqft[fromUnit];
};

const convertFromSqft = (sqftValue, toUnit) => {
  return sqftValue / conversionToSqft[toUnit];
};

const handleDisplayValueChange = (e) => {
  const inputValue = parseFloat(e.target.value);
  setDisplayValue(e.target.value);

  if (!isNaN(inputValue)) {
    const sqft = convertToSqft(inputValue, unit);
    setValue("project_size", sqft); // Set hidden value in sqft
  }
};


const handleUnitChange = (e) => {
  const newUnit = e.target.value;
  const sqftValue = parseFloat(getValues("project_size")); // already in sqft

  let updatedDisplay = "";
  if (!isNaN(sqftValue)) {
    updatedDisplay = convertFromSqft(sqftValue, newUnit).toFixed(2);
  }

  setUnit(newUnit);
  setDisplayValue(updatedDisplay);
};
const MAX_FILE_SIZE_MB = 15;

const handleDocChange = (e) => {
  const files = Array.from(e.target.files);
  const validFiles = [];

  files.forEach((file) => {
    if (file.size <= MAX_FILE_SIZE_MB * 1024 * 1024) {
      validFiles.push(file);
    } else {
      alert(`"${file.name}" is too large. Max allowed size is ${MAX_FILE_SIZE_MB} MB.`);
    }
  });

  // Append to existing files
  const updatedFiles = [...selectedDocs, ...validFiles];
  setSelectedDocs(updatedFiles);
  setValue("verification_docs", updatedFiles);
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

const removeDoc = (index) => {
  // Cleanup URL if it's an image
  const fileToRemove = selectedDocs[index];
  if (fileToRemove.type.startsWith("image/")) {
    URL.revokeObjectURL(fileToRemove.previewUrl || URL.createObjectURL(fileToRemove));
  }

  const updatedDocs = selectedDocs.filter((_, i) => i !== index);
  setSelectedDocs(updatedDocs);
  setValue("verification_docs", updatedDocs);
};





const toWords = new ToWords({
  localeCode: "en-IN", // Indian numbering system
  converterOptions: {
    currency: true,
    ignoreDecimal: true,
    ignoreZeroCurrency: true,
  },
})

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

  const validateStep = async () => {
  if (step === 1) {
    return await trigger([
      "plot_type",
      "title",
      "user_name",
      "city",
      "locality",
   "google_maplink",
      "plot_desc"
    ]);
  } else if (step === 2) {
    return await trigger([
      "area_sqft",
      "plot_length",
      "plot_width",
      "price",
      "site_plan_data",
      "road_width",
      "project_size",
      "no_ofplots"
    ]);
  } else if (step === 3) {
    return await trigger([
      "rera_id",
      "possesion_status",
      "plot_ownership",
      "authority_body"
    ]);
  } else if (step === 4) {
    return await trigger([
      "is_gated",
      "is_featuredproject",
      "is_citytopproject",
      "images",
      "site_plan_image",
      "highlights",
      "amenities",
       "verification_docs",
      "nearby"
    ]);
  }
  return true;
};


const onSubmit = async (formData) => {
  if (!user) return;

  // Base plot area conversion
  const areaInSqft =
    parseFloat(formData.area_sqft) * AREA_CONVERSION[areaUnit];

  // Length & Width conversion
  const normalizedLength =
    parseFloat(formData.plot_length) * LENGTH_CONVERSION_TO_FEET[lengthUnit];
  const normalizedWidth =
    parseFloat(formData.plot_width) * LENGTH_CONVERSION_TO_FEET[widthUnit];

  // Other plots area conversion
  const processedOtherPlots = formData.site_plan_data.map((item, index) => {
    let area = parseFloat(item.area) || 0;
    const unit = areaUnits[index]; // make sure areaUnits is accessible
    if (unit === "sqyd") area *= 9;
    if (unit === "sqm") area *= 10.7639;
    return { ...item, area };
  });

  // Submit all data
  fnCreateJob({
    ...formData,
    user_id: user.id,
    verification_docs: selectedDocs,
    images: selectedImages,
    site_plan_image: selectedSiteImages,
    area_sqft: areaInSqft, // base plot in sqft
    plot_width: normalizedWidth,
    plot_length: normalizedLength,
    site_plan_data: processedOtherPlots, // ✅ processed other plots
  });
};


 const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);

    const totalCount = selectedImages.length + files.length;
    if (totalCount > 8) {
      alert("You can upload a maximum of 8 images.");
      return;
    }

    const compressedWebPs = [];
    const newPreviews = [];

    for (const file of files) {
      try {
        // Compress image
        const compressed = await imageCompression(file, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1024,
          useWebWorker: true,
        });

        // Convert to WebP
        const webpFile = await convertToWebP(compressed);

        // Generate preview
        const previewUrl = URL.createObjectURL(webpFile);

        compressedWebPs.push(webpFile);
        newPreviews.push(previewUrl);
      } catch (error) {
        console.error("Image optimization failed:", error);
      }
    }

    const updatedImages = [...selectedImages, ...compressedWebPs];
    const updatedPreviews = [...previewUrls, ...newPreviews];

    setSelectedImages(updatedImages);
    setPreviewUrls(updatedPreviews);
    setValue("images", updatedImages); // Sync with React Hook Form
  };
  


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

    setSelectedSiteImages(webpFile);
    setSitePlanPreview(URL.createObjectURL(webpFile));
    setValue("site_plan_image", webpFile);
  } catch (error) {
    console.error("Error compressing/converting image:", error);
  }
};


const [areaUnits, setAreaUnits] = useState(fields.map(() => "sqft"));

const handleOtherAreaUnitChange = (e, index) => {
  const updated = [...areaUnits];
  updated[index] = e.target.value;
  setAreaUnits(updated);
};




  const handleRemoveSiteImage = () => {
    if (sitePlanPreview) URL.revokeObjectURL(sitePlanPreview);

    setSelectedSiteImages(null);
    setSitePlanPreview(null);
    setValue("site_plan_image", null);
  };

  const handleSitePriceChange = (e, index) => {
    const raw = e.target.value.replace(/,/g, "").trim();
    const number = Number(raw); // ✅ Use Number instead of parseInt for better handling

    const updatedFormatted = { ...formattedPrices };
    const updatedWords = { ...SitepriceInWords };

    if (!isNaN(number) && raw !== "") {
      updatedFormatted[index] = number.toLocaleString("en-IN");
      updatedWords[index] = numWords(number) + " rupees"; // ✅ Will now be safe
      setValue(`site_plan_data.${index}.price`, raw);
    } else {
      updatedFormatted[index] = "";
      updatedWords[index] = "";
      setValue(`site_plan_data.${index}.price`, "");
    }

    setFormattedPrices(updatedFormatted);
    setSitepriceInWords(updatedWords);
  };

  useEffect(() => {
    if (dataCreateJob) {
      setShowPopup(true);
      reset();

      const timer = setTimeout(() => setShowPopup(false), 3000);

      // Clean up previews
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      if (sitePlanPreview) URL.revokeObjectURL(sitePlanPreview);

      // Clear all state
      setSelectedImages([]);
      setSelectedSiteImages(null);
      setSelectedDocs([]);
      setSitePlanPreview(null);
      setPreviewUrls([]);
      setFormattedPrice("");
      setPriceInWords("");
      setFormattedPrices({});
      setSitepriceInWords({});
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
        Admin Property Panel
      </h1>
      <div className="w-full mb-6 px-4">
        <div className="flex items-center justify-between text-sm font-semibold text-gray-500 mb-1">
          <span>Step {step} of 4</span>
          <span>
            {["Overview", "Specs", "Media", "Review"][step - 1]}
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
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
                Welcome Admin, please fill out some basic project details.
              </h1>
            </div>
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

            {/* Title */}


            <div>
              <label htmlFor="title" className="block font-semibold text-sm mb-1">
                Project Name
              </label>
              <Input
                id="title"
                placeholder="Project Name"
                {...register("title")}
              />
            </div>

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
    Select Locality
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

        <div>
              <label
                htmlFor="user_name"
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
               Project Description (Minimum 10 words)
              </label>
              <Textarea
                id="plot_desc"
                placeholder="Detailed description about the project..."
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
                Project Specifications
              </h1>
            </div>








            <div>
              <label htmlFor="area_sqft" className="block font-semibold text-sm mb-1">
                Base Plot Area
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
            </div>

            {/* Length and Width */}
         <div className="grid grid-cols-2 gap-4 mt-4">
  {/* Length */}
  <div>
    <label className="block text-sm font-semibold mb-1">Length</label>
    <div className="flex items-center gap-2">
      <input
        type="number"
        placeholder="e.g. 60"
        {...register("plot_length", {
          valueAsNumber: true,
          required: "Plot length is required",
          min: { value: 1, message: "Plot length must be greater than 0" },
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
    <label className="block text-sm font-semibold mb-1">Width</label>
    <div className="flex items-center gap-2">
      <input
        type="number"
        placeholder="e.g. 30"
        {...register("plot_width", {
          valueAsNumber: true,
          required: "Plot width is required",
          min: { value: 1, message: "Plot width must be greater than 0" },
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
      <p className="text-red-500 text-sm mt-1">{errors.plot_width.message}</p>
    )}
  </div>
</div>


            <div>
              <label htmlFor="price" className="block font-semibold text-sm mb-1">
                Base Plot Price (₹)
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
                  {/* Plot Area Field */}
<div>
  <label className="block text-sm font-semibold text-gray-700 mb-1">
    Plot Area <span className="text-gray-400">(e.g. 1000 sqft)</span>
  </label>

  <div className="flex gap-2">
    <input
      {...register(`site_plan_data.${index}.area`)}
      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="e.g. 1000"
    />
    <select
      value={areaUnits[index] || "sqft"}
      onChange={(e) => handleOtherAreaUnitChange(e, index)}
      className="border rounded-lg px-2 py-2 text-sm"
    >
      <option value="sqft">sqft</option>
      <option value="sqyd">sq. yd</option>
      <option value="sqm">sq. meter</option>
    </select>
  </div>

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
                        value={formattedPrices[index] || ""}
                        onChange={(e) => handleSitePriceChange(e, index)}
                        placeholder="e.g. ₹12,00,000"
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="hidden"
                        {...register(`site_plan_data.${index}.price`)}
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


            {/* Road Width */}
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









            {/* Price */}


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
          <div>
  <label className="block text-sm font-bold text-gray-900 mb-1">
    Total Project Area
  </label>
  <div className="flex gap-2">
    <input
      type="number"
      value={displayValue}
      onChange={handleDisplayValueChange}
      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder={`e.g. 1000 ${unit}`}
    />
    <select
      value={unit}
      onChange={handleUnitChange}
      className="border rounded-lg px-2 py-2 text-sm"
    >
      <option value="sq.ft">sq.ft</option>
      <option value="sq.yard">sq.yard</option>
      <option value="sq.meter">sq.meter</option>
    </select>
  </div>
  <input type="hidden" {...register("project_size")} />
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


            {/* Plot Ownership */}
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
                Project Highlights & Media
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


            <div>
              <label className="block font-semibold text-sm mb-1">
                Upload Project Photos (Max 8)
              </label>

              <Input
                type="file"
                accept="image/*"
                disabled={selectedImages.length >= 8}
                multiple
                onChange={handleImageChange}
              />

              {errors?.images && (
                <p className="text-red-500 text-sm">{errors.images.message}</p>
              )}

              {previewUrls.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-4">
                  {previewUrls.map((url, index) => (
                    <div
                      key={index}
                      className={`relative w-32 h-32 border-2 rounded overflow-hidden ${index === 0 ? 'border-blue-500' : 'border-gray-300'
                        }`}
                    >
                      <img
                        src={url}
                        alt={`preview-${index}`}
                        className="w-full h-full object-cover"
                      />

                      {/* Remove Image Button */}
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-1 right-1 bg-white text-black rounded-full p-1 shadow"
                      >
                        <X size={16} />
                      </button>

                      {/* Make Cover Photo Button */}
                      <button
                        type="button"
                        onClick={() => makeCoverImage(index)}
                        className={`absolute bottom-1 left-1 text-xs px-2 py-1 rounded ${index === 0 ? 'bg-blue-500 text-white' : 'bg-white text-black'
                          }`}
                      >
                        {index === 0 ? 'Cover Photo' : 'Make Cover Photo'}
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>


            <div>
              <label className="block font-semibold text-sm mb-1">
                Upload Site Plan
              </label>

              <Input
                type="file"
                accept="image/*"
                onChange={handleSiteImageChange}
              />

              {errors?.images && (
                <p className="text-red-500 text-sm">{errors.site_plan_image.message}</p>
              )}

              {sitePlanPreview && (
                <div className="relative w-32 h-32 mt-4">
                  <img
                    src={sitePlanPreview}
                    alt="Site Plan Preview"
                    className="w-full h-full object-cover rounded"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveSiteImage}
                    className="absolute top-1 right-1 bg-white text-black rounded-full p-1 shadow"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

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

  {/* Preview Section */}
  {selectedDocs.length > 0 && (
    <div className="mt-3 space-y-2">
      {selectedDocs.map((file, idx) => (
        <div
          key={idx}
          className="flex items-center gap-2 border p-2 rounded relative"
        >
          {/* Image Preview */}
          {file.type.startsWith("image/") ? (
            <img
              src={URL.createObjectURL(file)}
              alt={file.name}
              className="w-16 h-16 object-cover rounded border"
            />
          ) : (
            <span className="text-gray-500">📄</span>
          )}

          {/* File Name */}
          <span className="text-sm flex-1 truncate">{file.name}</span>

          {/* Remove Button */}
          <button
            type="button"
            onClick={() => removeDoc(idx)}
            className="text-red-500 hover:text-red-700 text-lg"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )}
</div>



             <div>
              <label className="block font-semibold text-sm mb-1">Gated Community Property?</label>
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



            <div className="mb-4">
              <label className="block font-semibold text-sm mb-2">
                Where do you want to post this project?
              </label>

              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    {...register("is_citytopproject")}
                    className="accent-blue-600"
                  />
                  <span>City's Top Projects</span>
                </label>

                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    {...register("is_featuredproject")}
                    className="accent-blue-600"
                  />
                  <span>Featured Projects</span>
                </label>
              </div>

              {(errors?.is_citytopproject || errors?.is_featuredproject) && (
                <p className="text-red-500 text-sm mt-1">
                  Please choose at least one option (optional validation)
                </p>
              )}
            </div>


            {/* Submit Button */}
            {errorCreateJob?.message && (
              <p className="text-red-500 text-sm">{errorCreateJob.message}</p>
            )}
            {loadingCreateJob &&     
             <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
              <svg className="animate-spin h-8 w-8 text-blue-600 mb-2" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              <p className="text-sm text-gray-700">Submitting information...</p>
            </div>
          </div>
          }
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



export default AdminDashboard;







