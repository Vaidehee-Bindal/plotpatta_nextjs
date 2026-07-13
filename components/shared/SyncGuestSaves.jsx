"use client";

import { useUser } from "@/components/shared/clerk";
import { useEffect } from "react";
import useFetch from "@/hooks/use-fetch";
import { saveProperty } from "@/services/property";

const SyncGuestSaves = () => {
  const { user } = useUser();
  const { fn: fnSave } = useFetch(saveProperty);

  useEffect(() => {
    if (!user?.id) return;

    const savedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");

    if (savedJobs.length > 0) {
      savedJobs.forEach((jobId) => {
        fnSave({ user_id: user.id, job_id: jobId });
      });
      localStorage.removeItem("savedJobs");
    }
  }, [user?.id]);

  return null;
};

export default SyncGuestSaves;






