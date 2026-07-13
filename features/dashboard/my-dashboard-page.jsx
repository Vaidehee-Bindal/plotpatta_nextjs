"use client";

import { useUser, UserProfile, SignOutButton, SignedIn } from "@/components/shared/clerk";
import { useEffect, useState, useMemo } from "react";
import { BarLoader } from "react-spinners";
import CreatedJobs from "@/components/dashboard/created-jobs";
import ApplicationCard from "@/components/dashboard/application-card";
import { getMyJobs } from "@/services/property";
import useFetch from "@/hooks/use-fetch";
 import { MapPin, Calendar, Filter } from "lucide-react";
import {
  useNavigate
} from "@/components/shared/navigation";
 import {
  useSearchParams,
} from "@/components/shared/navigation";
 import useSubscription from "@/hooks/useSubscription";
 import localitiesData from "@/data/localities.json"; // adjust path if needed
 import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
// import { MapPin } from "lucide-react";
import {
  FaList,
  FaEnvelope,
  FaUserCircle,
  FaChartBar,
  FaSignOutAlt,
  FaPhoneAlt,
  FaClipboardList,
} from "react-icons/fa";

//  import localitiesData from "@/data/localities";
// import { useMemo } from "react";
import * as Popover from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";
import { Download, RotateCcw } from "lucide-react";



const MyDashboard = () => {
  const { user, isLoaded } = useUser();
  const [filterStatus, setFilterStatus] = useState("All");
 const [searchParams, setSearchParams] =
  useSearchParams();
const navigate =
  useNavigate();
const [
  cancelModalOpen,
  setCancelModalOpen
] = useState(false);

const [
  cancellingSubscription,
  setCancellingSubscription
] = useState(false);

const [
  cancelSuccessOpen,
  setCancelSuccessOpen
] = useState(false);



const currentTab =
  searchParams.get("tab") ||
  "listings";


const handleCancelSubscription =
  () => {

  setCancelModalOpen(
    true
  );
};

const confirmCancelSubscription =
  async () => {

  try {

    setCancellingSubscription(
      true
    );

    const res =
      await fetch(

        "https://kcwvbrzhvttmzjqgaqiz.supabase.co/functions/v1/cancel-subscription",

        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify({

              clerkId:
                user.id,
            }),
        }
      );

    const data =
      await res.json();


if (data.success) {

  setCancelSuccessOpen(
    true
  );

  setTimeout(() => {

    window.location.reload();

  }, 2500);


    } else {

      alert(
        data.error ||
        "Failed to cancel subscription"
      );
    }

  } catch (err) {

    console.error(err);

    alert(
      "Something went wrong"
    );

  } finally {

    setCancellingSubscription(
      false
    );

    setCancelModalOpen(
      false
    );
  }
};



const setCurrentTab = (tab) => {
  setSearchParams({
    tab,
  });
};// listings | enquiries | profile | analytics
  const [selectedJobId, setSelectedJobId] = useState("All");
const [range, setRange] = useState({ from: null, to: null });
const [quickFilter, setQuickFilter] = useState(null);
const [selectedCity, setSelectedCity] = useState("All");
const [selectedLocality, setSelectedLocality] = useState("All");
const [postedDate, setPostedDate] = useState("");

const {
  subscription,
  userData,
  loading: subscriptionLoading,
} = useSubscription();

  const { loading: loadingJobs, data: fetchedJobs, fn: fetchJobs } = useFetch(
    getMyJobs,
    { user_id: user?.id }
  );

  const cities = ["All", ...new Set(fetchedJobs?.map(j => j.city).filter(Boolean))];
const localities =
  selectedCity === "All"
    ? ["All"]
    : [
        "All",
        ...new Set(
          localitiesData
            .filter(
              (item) =>
                item.city?.toLowerCase() === selectedCity?.toLowerCase()
            )
            .map((item) => item.locality)
        ),
      ];

  useEffect(() => {
    if (isLoaded && user) fetchJobs();
  }, [isLoaded, user]);

  // Memoize filtered jobs for enquiries to avoid recalculation
  const filteredJobsForEnquiries = useMemo(() => {
    return fetchedJobs?.filter((job) => selectedJobId === "All" || selectedJobId === job.id) || [];
  }, [fetchedJobs, selectedJobId]);

  if (!isLoaded) {
    return <BarLoader className="mb-4" width="100%" color="#36d7b7" />;
  }

  const formatText = (text) => {
  if (!text) return "";
  return text
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const renderListingsTab = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Listings</h2>
      <div className="bg-white border rounded-xl p-5 shadow-sm">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-indigo-500" />
            <h3 className="text-sm font-semibold text-gray-800 tracking-wide">
              Filters
            </h3>
          </div>
          <button
            onClick={() => {
              setFilterStatus("All");
              setSelectedCity("All");
              setSelectedLocality("All");
              setPostedDate("");
            }}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg border border-gray-200 hover:bg-gray-200 hover:text-gray-800 transition-all duration-200 active:scale-95"
          >
            <RotateCcw size={14} />
            Reset Filters
          </button>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-end gap-5">

          {/* STATUS */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-800 uppercase tracking-wide">
              Property Status
            </label>

            <div className="flex flex-wrap gap-2">
              {["All", "Verified", "Rejected"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                    filterStatus === status
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* CITY */}
          <div className="flex flex-col gap-2 min-w-[220px]">
            <label className="text-xs font-semibold text-gray-800 uppercase tracking-wide">
              City
            </label>

            <div className="relative">
              <MapPin
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10"
              />

              <Select
                value={selectedCity}
                onValueChange={(value) => {
                  setSelectedCity(value);
                  setSelectedLocality("All");
                }}
              >
             <SelectTrigger className="pl-9 h-10 text-sm">
  <SelectValue placeholder="Select city">
    {selectedCity !== "All" ? formatText(selectedCity) : "All Cities"}
  </SelectValue>
</SelectTrigger>

             <SelectContent>
  {cities.map((city) => (
    <SelectItem key={city} value={city}>
      {city === "All" ? "All Cities" : formatText(city)}
    </SelectItem>
  ))}
</SelectContent>
              </Select>
            </div>
          </div>

          {/* LOCALITY */}
          <div className="flex flex-col gap-2 min-w-[220px]">
            <label className="text-xs font-semibold text-gray-800 uppercase tracking-wide">
              Locality
            </label>

            <div className="relative">
              <MapPin
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10"
              />

              <Select
                value={selectedLocality}
                onValueChange={(value) => setSelectedLocality(value)}
              >
                <SelectTrigger className="pl-9 h-10 text-sm">
                  <SelectValue placeholder="Select locality" />
                </SelectTrigger>

                <SelectContent>
                  {localities.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* DATE */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-800 uppercase tracking-wide">
              Posted Date
            </label>

            <Popover.Root>
              <Popover.Trigger asChild>
                <button className="flex items-center gap-2 px-3 py-2 bg-white border rounded-lg text-sm shadow-sm hover:bg-gray-50 min-w-[200px]">
                  <Calendar size={14} className="text-gray-400" />

                  {postedDate ? (
                    format(new Date(postedDate), "dd MMM yyyy")
                  ) : (
                    <span className="text-gray-400">Select date</span>
                  )}
                </button>
              </Popover.Trigger>

              <Popover.Content className="bg-white p-3 rounded-lg shadow-lg">
                <DayPicker
                  mode="single"
                  selected={postedDate ? new Date(postedDate) : undefined}
                  onSelect={(date) => {
                    if (!date) return;
                    setPostedDate(date.toISOString().split("T")[0]);
                  }}
                />
              </Popover.Content>
            </Popover.Root>
          </div>

        </div>
      </div>

      <CreatedJobs
        filterStatus={filterStatus}
        selectedCity={selectedCity}
        selectedLocality={selectedLocality}
        postedDate={postedDate}
      />
    </div>
  );
};

const renderEnquiriesTab = () => {
  let finalFromDate = range.from;
  let finalToDate = range.to;

  if (quickFilter) {
    const today = new Date();

    if (quickFilter === "today") {
      finalFromDate = today;
      finalToDate = today;
    }

    if (quickFilter === "7days") {
      const past = new Date();
      past.setDate(today.getDate() - 7);
      finalFromDate = past;
      finalToDate = today;
    }

    if (quickFilter === "30days") {
      const past = new Date();
      past.setDate(today.getDate() - 30);
      finalFromDate = past;
      finalToDate = today;
    }
  }

  // ✅ FILTERED APPLICATIONS
const filteredApplications = filteredJobsForEnquiries
  .flatMap((job) =>
    job.applications
      ?.filter((app) => {
        if (!app.created_at) return true;

        const appDate = new Date(app.created_at);

        if (finalFromDate) {
          const start = new Date(finalFromDate);
          start.setHours(0, 0, 0, 0);
          if (appDate < start) return false;
        }

        if (finalToDate) {
          const end = new Date(finalToDate);
          end.setHours(23, 59, 59, 999);
          if (appDate > end) return false;
        }

        return true;
      })
      .map((application) => {
        const rawTitle = `${job.title || "Property"}${
          job.locality || job.city
            ? `, ${[job.locality, job.city].filter(Boolean).join(", ")}`
            : ""
        }`;

        const jobTitle = rawTitle.replace(/\b\w/g, (char) =>
          char.toUpperCase()
        );

        return {
          ...application,
          jobTitle,
        };
      }) || []
  )
  .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));


  // ✅ TOTAL ENQUIRIES
  const totalApplications = filteredApplications.length;

  // ✅ PER JOB COUNT (FILTERED)
 const applicationsPerJob = filteredJobsForEnquiries.map((job) => {
  const count =
    job.applications?.filter((app) => {
      if (!app.created_at) return true;

      const appDate = new Date(app.created_at);

      if (finalFromDate) {
        const start = new Date(finalFromDate);
        start.setHours(0, 0, 0, 0);
        if (appDate < start) return false;
      }

      if (finalToDate) {
        const end = new Date(finalToDate);
        end.setHours(23, 59, 59, 999);
        if (appDate > end) return false;
      }

      return true;
    }).length || 0;

  // 🔥 FORMAT JOB TITLE
  const baseTitle = job.title || "Property";

  const location = [job.locality, job.city]
    .filter(Boolean)
    .join(", ");

  const rawTitle = location ? `${baseTitle}, ${location}` : baseTitle;

  const jobTitle = rawTitle.replace(/\b\w/g, (char) => char.toUpperCase());

  return { jobTitle, count };
});

  // ✅ EXPORT FUNCTION
  const exportToExcel = () => {
    const data = filteredApplications.map((app) => ({
      Name: app.name,
      Phone: app.phone,
      Email: app.email,
      Property: app.jobTitle,
      Date: new Date(app.created_at).toLocaleString(),
      Message: app.message,
      
    }));

    

    import("xlsx").then((XLSX) => {
      import("file-saver").then(({ saveAs }) => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Enquiries");

        const excelBuffer = XLSX.write(workbook, {
          bookType: "xlsx",
          type: "array",
        });

        const blob = new Blob([excelBuffer], {
          type: "application/octet-stream",
        });

        saveAs(blob, "plotpatta_enquiries.xlsx");
      });
    });
  };

  return (
  <div>
  <h2 className="text-2xl font-bold mb-4">Your Enquiries</h2>

  {/* 🔥 STATIC TOP SECTION */}
  <div className="bg-gray-100 rounded p-4 mb-4">

    {/* TOP BAR */}
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-lg font-semibold">
        Total Enquiries: {totalApplications || 0}
      </h3>

 <button
  onClick={exportToExcel}
  disabled={!filteredApplications.length}
  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
    filteredApplications.length
      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-sm hover:shadow-md hover:scale-[1.02]"
      : "bg-gray-200 text-gray-400 cursor-not-allowed"
  }`}
>
  <Download size={16} />
  Download Leads
</button>
    </div>

    {/* QUICK FILTERS */}
    <div className="flex flex-wrap items-center gap-3 mb-4">
      {[
        { label: "Today", type: "today" },
        { label: "Last 7 Days", type: "7days" },
        { label: "Last 30 Days", type: "30days" },
      ].map((item) => (
        <button
          key={item.type}
          onClick={() => {
            setQuickFilter(item.type);
            setRange({ from: null, to: null });
          }}
          className={`px-3 py-1 rounded-full text-sm ${
            quickFilter === item.type
              ? "bg-indigo-600 text-white"
              : "bg-gray-200"
          }`}
        >
          {item.label}
        </button>
      ))}

      {/* CALENDAR */}
      <Popover.Root>
        <Popover.Trigger asChild>
          <button className="px-4 py-2 bg-white border rounded-lg shadow-sm">
            📅 {range.from
              ? `${format(range.from, "dd MMM")} - ${
                  range.to ? format(range.to, "dd MMM yyyy") : ""
                }`
              : "Select Date Range"}
          </button>
        </Popover.Trigger>

        <Popover.Content className="bg-white p-3 rounded-lg shadow-lg">
          <DayPicker
            mode="range"
            selected={range}
            onSelect={(val) => {
              setRange(val || { from: null, to: null });
              setQuickFilter(null);
            }}
          />
        </Popover.Content>
      </Popover.Root>
    </div>

    {/* PER PROPERTY STATS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {applicationsPerJob.map((item, index) => (
        <div key={index} className="bg-white p-4 rounded-lg shadow">
         <p className="text-sm font-semibold text-gray-900 leading-snug">
  {item.jobTitle}
</p>
          <p className="text-2xl font-bold text-indigo-600">
            {item.count}
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* 🔥 DYNAMIC CONTENT (only this changes) */}
  {loadingJobs ? (
    <BarLoader className="mt-4" width="100%" color="#36d7b7" />
  ) : fetchedJobs?.length > 0 ? (
    <>
      {/* PROPERTY FILTER */}
      
      <div className="bg-white border rounded-xl p-4 mb-6 shadow-sm">

  {/* 🔥 Header */}
  <div className="flex items-center justify-between mb-3">
    <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
      Filter by Property
    </h3>

    <span className="text-xs text-gray-400">
      {fetchedJobs.length} total
    </span>
  </div>

  {/* 🔥 Buttons */}
  <div className="flex flex-wrap gap-2">

    {/* All Button */}
    <button
      onClick={() => setSelectedJobId("All")}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
        selectedJobId === "All"
          ? "bg-indigo-600 text-white shadow-sm"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      All Properties
    </button>

    {/* Jobs */}
    {fetchedJobs.map((job) => {
      const baseTitle = job.title || "Property";

      const location = [job.locality, job.city]
        .filter(Boolean)
        .join(", ");

      const rawTitle = location ? `${baseTitle}, ${location}` : baseTitle;

      const jobTitle = rawTitle.replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );

      return (
     <button
  key={job.id}
  onClick={() => setSelectedJobId(job.id)}
  className={`flex items-start gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all max-w-[260px] text-left ${
    selectedJobId === job.id
      ? "bg-indigo-600 text-white shadow-md"
      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
  }`}
>
  <span className="leading-snug break-words">
    {jobTitle}
  </span>
</button>
      );
    })}
  </div>
</div>

      {/* ENQUIRIES */}
      {filteredApplications.length > 0 ? (
        filteredApplications.map((application) => (
          <div key={application.id} className="mb-4">
            <ApplicationCard
              application={application}
              jobTitle={application.jobTitle}
            />
          </div>
        ))
      ) : (
        <div className="text-center text-gray-500 py-6">
          No Enquiries found
        </div>
      )}
    </>
  ) : (
    <div className="text-center py-8">
      No listings yet
    </div>
  )}
</div>
  );
};

  const renderAnalyticsTab = () => (
    <div>
      <h2 className="text-2xl font-bold mb-6">Analytics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-indigo-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Total Listings</h3>
          <p className="text-2xl">{fetchedJobs?.length || 0}</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Verified</h3>
          <p className="text-2xl">
            {fetchedJobs?.filter((j) => j.status === "Verified").length || 0}
          </p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Pending</h3>
          <p className="text-2xl">
            {fetchedJobs?.filter((j) => j.status === "Pending").length || 0}
          </p>
        </div>
        <div className="bg-red-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Enquiries</h3>
          <p className="text-2xl">
            {fetchedJobs?.reduce((acc, job) => acc + (job.applications?.length || 0), 0) || 0}
          </p>
        </div>
      </div>
    </div>
  );

const renderSubscriptionTab = () => {

  if (subscriptionLoading) {

    return (
      <BarLoader
        className="mb-4"
        width="100%"
        color="#36d7b7"
      />
    );
  }

  const usedListings =
    userData?.listings_used || 0;

  const maxListings =
    subscription?.plans?.max_listings || 0;

  const remainingListings =
    Math.max(
      0,
      maxListings - usedListings
    );

  const usagePercentage =
    maxListings > 0
      ? (usedListings / maxListings) *
        100
      : 0;

  const remainingDays =
    subscription?.remaining_days || 0;

  const months =
    Math.floor(remainingDays / 30);

  const days =
    remainingDays % 30;

  const expiryDate =
    subscription?.expires_at
      ? new Date(
          subscription.expires_at
        ).toLocaleDateString(
          "en-IN",
          {
            day: "numeric",
            month: "long",
            year: "numeric",
          }
        )
      : null;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-gray-900">

            Subscription

          </h2>

          <p className="text-gray-500 mt-1">

            Manage your plan and usage

          </p>
        </div>

        <div className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">

          {subscription
            ? "Active Plan"
            : "Free User"}

        </div>
      </div>

   {/* Main Plan Card */}
<div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#4F46E5] via-[#2563EB] to-[#06B6D4] p-6 text-white shadow-xl">

  {/* Glow */}
  <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-3xl" />

  <div className="relative z-10">

    {/* Label */}
    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">

      Current Subscription

    </p>

    {/* Plan Name */}
    <div className="flex items-center justify-between mt-2">

      <h3 className="text-3xl font-bold tracking-tight text-white">

        {subscription?.plans?.name ??
          "Free Plan"}

      </h3>

   <div className="bg-white px-3 py-1.5 rounded-full border border-white/30 shadow-lg">

  <span className="text-xs font-semibold text-indigo-700 tracking-wide flex items-center gap-1.5">

    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

    Active Plan

  </span>

</div>
    </div>

    {subscription ? (

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">

        {/* Remaining Time */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">

          <p className="text-[11px] font-medium uppercase tracking-wide text-gray-500">

            Remaining Time

          </p>

          <h4 className="text-2xl font-bold mt-1 text-gray-900">

            {subscription?.plans?.price_paise === 0

  ? "Lifetime"

  : `${months}m ${days}d`}

          </h4>

          <p className="text-xs text-gray-500 mt-1">

            Plan validity remaining

          </p>

        </div>

        {/* Expiry */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">

          <p className="text-[11px] font-medium uppercase tracking-wide text-gray-500">

            Expiry Date

          </p>

          <h4 className="text-base font-semibold mt-1 text-gray-900 leading-snug">

            {subscription?.plans?.price_paise === 0

  ? "No Expiry"

  : expiryDate}

          </h4>

          <p className="text-xs text-gray-500 mt-1">

            Subscription end date

          </p>

        </div>

        {/* Listings */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">

          <p className="text-[11px] font-medium uppercase tracking-wide text-gray-500">

            Listings Remaining

          </p>

          <h4 className="text-2xl font-bold mt-1 text-gray-900">

            {remainingListings}

          </h4>

          <p className="text-xs text-gray-500 mt-1">

            Out of {maxListings} total

          </p>

        </div>

      </div>

    ) : (

      <div className="mt-5 bg-white rounded-2xl p-4 shadow-lg">

        <p className="text-sm text-gray-700 leading-relaxed">

          Upgrade to unlock premium
          listing features, higher
          limits, and priority lead
          access.

        </p>

      </div>
    )}
  </div>
</div>

      {/* Usage Card */}
      {subscription && (

        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">

          <div className="flex items-center justify-between mb-5">

            <div>
              <h3 className="text-xl font-bold text-gray-900">

                Listings Usage

              </h3>

              <p className="text-sm text-gray-500 mt-1">

                Monitor your property posting quota

              </p>
            </div>

            <div className="text-right">

              <h4 className="text-2xl font-bold text-indigo-600">

                {usedListings}
                /
                {maxListings}

              </h4>

              <p className="text-xs text-gray-400">

                Listings Used

              </p>

            </div>
          </div>

          {/* Progress */}
          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">

            <div
              className={`h-full rounded-full transition-all duration-500 ${
                usagePercentage >= 90
                  ? "bg-red-500"
                  : usagePercentage >= 70
                  ? "bg-yellow-500"
                  : "bg-indigo-600"
              }`}
              style={{
                width: `${usagePercentage}%`,
              }}
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">

            <div className="bg-gray-50 rounded-2xl p-4 text-center">

              <p className="text-xs text-gray-500">

                Used

              </p>

              <h4 className="text-xl font-bold text-gray-900 mt-1">

                {usedListings}

              </h4>

            </div>

            <div className="bg-green-50 rounded-2xl p-4 text-center">

              <p className="text-xs text-green-600">

                Remaining

              </p>

              <h4 className="text-xl font-bold text-green-700 mt-1">

                {remainingListings}

              </h4>

            </div>

            <div className="bg-indigo-50 rounded-2xl p-4 text-center">

              <p className="text-xs text-indigo-600">

                Total Limit

              </p>

              <h4 className="text-xl font-bold text-indigo-700 mt-1">

                {maxListings}

              </h4>

            </div>

          </div>

        </div>

        
      )}
{
  subscription?.plans?.price_paise > 0 && (

    <div className="mt-5">

      <button

        onClick={
          handleCancelSubscription
        }

        className="
          w-full
          md:w-auto
          bg-red-50
          hover:bg-red-100
          text-red-600
          border
          border-red-200
          px-5
          py-3
          rounded-2xl
          text-sm
          font-semibold
          transition
        "
      >

        Cancel Subscription

      </button>

    </div>
  )
}

{
  cancelSuccessOpen && (

    <div className="
      fixed
      inset-0
      z-[60]
      flex
      items-center
      justify-center
      bg-black/40
      backdrop-blur-sm
      p-4
    ">

      <div className="
        w-full
        max-w-md
        rounded-3xl
        bg-white
        p-8
        shadow-2xl
        text-center
        animate-in
        fade-in
        zoom-in-95
      ">

        <div className="
          w-20
          h-20
          mx-auto
          rounded-full
          bg-green-100
          flex
          items-center
          justify-center
        ">

          <span className="
            text-4xl
          ">
            ✓
          </span>

        </div>

        <h3 className="
          mt-6
          text-2xl
          font-bold
          text-gray-900
        ">

          Subscription Cancelled

        </h3>

        <p className="
          mt-3
          text-gray-600
          leading-relaxed
        ">

          Your account has been
          downgraded to
          <strong>
            {" "}
            PlotPatta Starter
          </strong>.

          <br /><br />

          You can continue using
          PlotPatta with starter
          access features and
          upgrade again anytime.

        </p>

      </div>

    </div>
  )
}



      {/* Upgrade CTA */}
      <div className="rounded-xl bg-gradient-to-r from-gray-900 to-black text-white p-8 shadow-xl">

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">

          <div>

            <h3 className="text-2xl font-bold">

              Need More Listings?

            </h3>

            <p className="text-white/70 mt-2 max-w-xl">

              Upgrade your subscription
              to increase listing limits,
              unlock premium visibility,
              and generate more qualified
              leads on PlotPatta.

            </p>

          </div>


<button
  onClick={() =>
    navigate(
      "/packages"
    )
  }

  className="
    group
    relative
    overflow-hidden
    bg-white
    text-black
    px-7
    py-3.5
    rounded-2xl
    font-semibold
    transition-all
    duration-300
    hover:scale-[1.02]
    hover:shadow-2xl
    hover:bg-gray-100
  "
>

  <span className="
    relative
    z-10
    flex
    items-center
    gap-2
  ">

    Upgrade Plan

    <span className="
      transition-transform
      duration-300
      group-hover:translate-x-1
    ">
      →
    </span>

  </span>

  <div className="
    absolute
    inset-0
    opacity-0
    group-hover:opacity-100
    transition
    duration-300
    bg-gradient-to-r
    from-white/0
    via-white/40
    to-white/0
    -translate-x-full
    group-hover:translate-x-full
  " />

</button>

        </div>
      </div>
{
  cancelModalOpen && (

    <div className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black/50
      backdrop-blur-sm
      p-4
    ">

      <div className="
        w-full
        max-w-md
        rounded-3xl
        bg-white
        p-7
        shadow-2xl
        animate-in
        fade-in
        zoom-in-95
      ">

        <div className="
          w-14
          h-14
          rounded-2xl
          bg-red-100
          flex
          items-center
          justify-center
          mb-5
        ">

          <span className="
            text-2xl
          ">
            ⚠️
          </span>

        </div>

        <h3 className="
          text-2xl
          font-bold
          text-gray-900
        ">

          Cancel Subscription?

        </h3>

        <p className="
          mt-3
          text-gray-600
          leading-relaxed
        ">

          Your premium visibility,
          enhanced lead access,
          and promotional benefits
          will be removed.

          <br /><br />

          Your account will be
          downgraded to
          <strong>
            {" "}
            PlotPatta Starter
          </strong>.

        </p>

        <div className="
          mt-7
          flex
          gap-3
        ">

          <button

            onClick={() =>
              setCancelModalOpen(
                false
              )
            }

            className="
              flex-1
              border
              border-gray-300
              hover:bg-gray-100
              py-3
              rounded-2xl
              font-semibold
              transition
            "
          >

            Keep Plan

          </button>

          <button

            onClick={
              confirmCancelSubscription
            }

            disabled={
              cancellingSubscription
            }

            className="
              flex-1
              bg-red-600
              hover:bg-red-700
              text-white
              py-3
              rounded-2xl
              font-semibold
              transition
              disabled:opacity-60
            "
          >

            {
              cancellingSubscription

                ? "Cancelling..."

                : "Cancel Subscription"
            }

          </button>

        </div>

      </div>

    </div>
  )
}
    </div>

  );
};



  const renderProfileTab = () => (
    <div className="w-full flex items-center justify-center">
      <UserProfile />
    </div>
  );

  return (
    <>
      <div className="min-h-screen hidden md:flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-50 text-gray-900 flex flex-col fixed top-0 left-0 h-screen shadow-lg mt-4">
          <div className="px-6 py-6 border-b border-gray-200 flex flex-col items-center text-center mt-14">
            <SignedIn>
              <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg shadow-sm">
                <div className="relative">
                  <img
                    src={user?.imageUrl || "https://via.placeholder.com/80"}
                    alt={user?.fullName || "User"}
                    className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500 shadow-md"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                </div>
                <div className="flex flex-col leading-tight">
                  <p className="text-sm font-semibold text-gray-900">{user?.fullName || "User"}</p>
                  <p className="text-xs text-gray-500">
                    {user?.primaryPhoneNumber?.phoneNumber || "+91-XXXXXXXXXX"}
                  </p>
                </div>
              </div>
            </SignedIn>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {[
              { tab: "listings", icon: FaList, label: "Listings" },
              { tab: "enquiries", icon: FaEnvelope, label: "Enquiries" },
              { tab: "analytics", icon: FaChartBar, label: "Analytics" },
              {tab: "subscription", icon: FaClipboardList, label: "Subscription"},
              { tab: "profile", icon: FaUserCircle, label: "Profile" },
            ].map(({ tab, icon: Icon, label }) => (
              <button
                key={tab}
                onClick={() => setCurrentTab(tab)}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                  currentTab === tab
                    ? "bg-indigo-600 text-white shadow-md"
                    : "hover:bg-indigo-100 hover:text-indigo-700"
                }`}
              >
                <Icon /> <span>{label}</span>
              </button>
            ))}

            <SignOutButton>
              <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg transition hover:bg-red-100 hover:text-red-600">
                <FaSignOutAlt /> <span>Logout</span>
              </button>
            </SignOutButton>
          </nav>

          {/* Support / Help Section */}
          <div className="px-4 py-6 border-t border-gray-200 mt-auto">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">Need Help?</h3>
            <a
              href="mailto:contact@plotpatta.com"
              className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 transition mb-2"
            >
              <FaEnvelope /> Contact Support
            </a>
            <a
              href="tel:+918955665566"
              className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 transition"
            >
              <FaPhoneAlt /> Call Support
            </a>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 ml-64 overflow-y-auto mt-14">
          <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 text-white rounded-lg p-4 mb-8 shadow-lg">
            <h1 className="text-lg sm:text-xl font-semibold">
              Welcome, {user?.firstName || "User"} to PlotPatta Dashboard!
            </h1>
          </div>

          {currentTab === "listings" && renderListingsTab()}
          {currentTab === "enquiries" && renderEnquiriesTab()}
          {currentTab === "analytics" && renderAnalyticsTab()}
          {currentTab === "subscription" && renderSubscriptionTab()}
          {currentTab === "profile" && renderProfileTab()}
        </main>
      </div>

      {/* Mobile Version */}
      <div className="sm:hidden mb-6 mt-24 px-3 max-w-screen-xl mx-auto scroll-smooth min-h-[36rem]">
        <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 text-white rounded-lg p-4 flex flex-col sm:flex-row justify-between items-center gap-3 mb-8 shadow-lg">
          <div className="text-lg sm:text-xl font-semibold text-center sm:text-left">
            Welcome, {user?.firstName || "User"} to PlotPatta Dashboard!
          </div>
          <div className="flex flex-wrap justify-center sm:justify-end gap-3">
            {["listings", "enquiries"].map((tab) => {
              const isActive = currentTab === tab;
              const Icon = tab === "listings" ? FaList : FaEnvelope;
              const label = tab === "listings" ? "Listings" : "Enquiries";
              return (
                <button
                  key={tab}
                  onClick={() => setCurrentTab(tab)}
                  className={`flex items-center gap-2 transition rounded-full px-4 py-2 text-sm sm:text-base ${
                    isActive ? "bg-white text-black font-bold" : "bg-white bg-opacity-20 hover:bg-opacity-40"
                  }`}
                >
                  <Icon className="w-4 h-4" /> {label}
                </button>
              );
            })}
          </div>
        </div>

        {currentTab === "listings" && renderListingsTab()}
        {currentTab === "enquiries" && renderEnquiriesTab()}
      </div>
    </>
  );
};

export default MyDashboard;







