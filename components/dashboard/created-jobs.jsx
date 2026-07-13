"use client";

import { getMyJobs } from "@/services/property";
import useFetch from "@/hooks/use-fetch";
import { useUser } from "@/components/shared/clerk";
import { BarLoader } from "react-spinners";
import { useEffect, useState } from "react";
import DashboardJobCard from "@/components/dashboard/DashboardJobCard";

const CreatedJobs = ({
  filterStatus = "All",
  selectedCity = "All",
    selectedLocality = "All",
  postedDate = "",
}) => {
  const { user } = useUser();
  const {
    loading: loadingCreatedJobs,
    data: fetchedJobs,
    fn: fnCreatedJobs,
  } = useFetch(getMyJobs, {
    user_id: user?.id,
  });

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fnCreatedJobs();
  }, []);

  // Update jobs from fetched data
  useEffect(() => {
    if (fetchedJobs) setJobs(fetchedJobs);
  }, [fetchedJobs]);

  // Delete handler: remove from local state
  const handleJobDelete = (jobId) => {
    setJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobId));
  };

  // Compute filtered jobs once
const filteredJobs = jobs.filter((job) => {
  // ✅ Status filter
  if (
    filterStatus !== "All" &&
    job.verification_status !== filterStatus
  ) {
    return false;
  }

  // ✅ City filter
  if (selectedCity !== "All" && job.city !== selectedCity) {
    return false;
  }

  // ✅ Locality filter (NEW)
  if (
    selectedLocality !== "All" &&
    job.locality?.toLowerCase() !== selectedLocality?.toLowerCase()
  ) {
    return false;
  }

  // ✅ Date filter
  if (postedDate) {
    const jobDate = new Date(job.created_at)
      .toISOString()
      .split("T")[0];

    if (jobDate !== postedDate) return false;
  }

  return true;
});

  return (
    <div>
      {loadingCreatedJobs ? (
        <BarLoader className="mt-4" width={"100%"} color="#36d7b7" />
      ) : (
        <div className="mt-8 gap-4 max-w-[1020px]">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <DashboardJobCard
                key={job.id}
                job={job}
                onjobAction={() => handleJobDelete(job.id)}
                showDelete={true}
              />
            ))
          ) : (
            <div className="text-center text-gray-500 text-lg mt-10">
              No{" "}
              <span className="capitalize font-semibold">
                {filterStatus.toLowerCase()}
              </span>{" "}
              properties found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreatedJobs;







