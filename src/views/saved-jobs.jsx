import { getSavedProperties, getProperties } from "@/apis/api_job";
import JobCard from "@/components/ui/job-card";
import useFetch from "@/hooks/use-fetch";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { BarLoader } from "react-spinners";

const SavedJobs = () => {
  const { user, isLoaded } = useUser();
  const [savedJobs, setSavedJobs] = useState([]);

  const {
    loading: loadingSavedJobs,
    data: fetchedSavedJobs,
    fn: fnSavedJobs,
  } = useFetch(getSavedProperties);

  const {
    loading: loadingAllJobs,
    data: allJobs,
    fn: fnAllJobs,
  } = useFetch(getProperties);

  // Fetch on load
  useEffect(() => {
    if (!isLoaded) return;
    if (user?.id) {
      fnSavedJobs();
    } else {
      fnAllJobs(); // for guests
    }
  }, [isLoaded, user]);

 // For logged-in users
useEffect(() => {
  if (user?.id && fetchedSavedJobs) {
    const uniqueProperties = Array.from(
      new Map(
        fetchedSavedJobs
          .filter((s) => s?.property?.id)
          .map((s) => [s.property.id, s.property])
      ).values()
    );

    console.log("uniqueProperties:", uniqueProperties);
    setSavedJobs(uniqueProperties);
  }
}, [fetchedSavedJobs, user]);

  // For guest users — localStorage match

  
  useEffect(() => {
    if (!user && allJobs) {
      const localSaved = JSON.parse(localStorage.getItem("savedJobs") || "[]");
      const uniqueIds = [...new Set(localSaved)];
      const matched = allJobs.filter((job) => uniqueIds.includes(job.id));
      setSavedJobs(matched);
    }
  }, [user, allJobs]);

    useEffect(() => {
  console.log("fetchedSavedJobs:", fetchedSavedJobs);
}, [fetchedSavedJobs]);

  const handleUnsave = (jobId) => {
    setSavedJobs((prev) => prev.filter((j) => j?.id !== jobId));
    if (!user) {
      const updated = JSON.parse(localStorage.getItem("savedJobs") || "[]").filter((id) => id !== jobId);
      localStorage.setItem("savedJobs", JSON.stringify(updated));
    }
  };

  if (!isLoaded || loadingSavedJobs || (!user && loadingAllJobs)) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }


  
return (
  <div className="mt-20 mb-10 px-3 container pt-5 min-h-[70vh]">
{savedJobs?.length ? (
  <>
    <h1 className="text-green-700 dark:gradient-title font-extrabold text-3xl sm:text-5xl text-center pb-8">
      Saved Properties
    </h1>
    <div className="mt-8 max-w-[1020px]">
      {savedJobs
        .filter((job) => job?.id)
        .map((job) => (
          <JobCard
            key={job.id}
            job={job}
            savedInit={true}
            onjobAction={() => handleUnsave(job.id)}
          />
        ))}
    </div>
  </>
) : (
  <div className="flex flex-col items-center justify-center text-center w-full h-[60vh]">
    <h2 className="text-green-700 dark:gradient-title font-extrabold text-3xl sm:text-5xl text-center pb-8">
      Saved Properties
    </h2>
    <h1 className="text-2xl sm:text-3xl font-semibold text-gray-700">
      No Saved Properties 👀
    </h1>
    <p className="text-gray-500 mt-2 max-w-md">
      You haven’t saved any properties yet. Explore listings and click the
      bookmark icon to save them for later.
    </p>
  </div>
)}
  </div>
);

};

export default SavedJobs;
