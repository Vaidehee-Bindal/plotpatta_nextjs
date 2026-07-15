"use client";

// hooks/useSavedJobs.js
import { useEffect, useState } from "react";
import { useUser } from "@/components/shared/clerk";
import useFetch from "@/hooks/use-fetch";
import { saveProperty } from "@/services/property";

const LOCAL_KEY = "savedJobs";

const useSavedJobs = (jobId, savedInit = false, onUnsave) => {
  const { user } = useUser();
  const [saved, setSaved] = useState(savedInit);
  const {
    data: saveResponse,
    loading,
    fn: fnSave,
  } = useFetch(saveProperty, {
    alreadySaved: saved,
  });

  // For guest users – sync with localStorage
  useEffect(() => {
    if (!user) {
      const savedJobs = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
      setSaved(savedJobs.includes(jobId));
    }
  }, [jobId, user]);

  // For signed-in users – update when saveResponse changes
  useEffect(() => {
    if (saveResponse !== undefined) {
      setSaved(saveResponse?.length > 0);
    }
  }, [saveResponse]);

const toggleSave = async () => {
  if (user) {
    await fnSave({ user_id: user.id, job_id: jobId });
    setSaved((prev) => !prev); // Ensure local UI updates instantly
    if (saved && typeof onUnsave === "function") {
      onUnsave(jobId); // <-- call parent callback if needed
    }
  } else {
    const savedJobs = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
    let updated;
    if (saved) {
      updated = savedJobs.filter((id) => id !== jobId);
    } else {
      updated = [...savedJobs, jobId];
    }
    localStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
    setSaved(!saved);
  }
};

  return { saved, toggleSave, loading };
};

export default useSavedJobs;







