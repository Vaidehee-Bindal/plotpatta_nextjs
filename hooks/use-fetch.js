"use client";

import { useSession } from "@/components/shared/clerk";
import { useState } from "react";

const useFetch = (cb, options = {}) => {
  const [data, setData] = useState(undefined);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const { session } = useSession();

  const fn = async (...args) => {
    setLoading(true);
    setError(null);

    try {
      let token = null;

      // Get token only if session exists (user is signed in)
      if (session) {
        token = await session.getToken({ template: "supabase" });
      }

      // Call the callback with or without token
      const response = await cb(token, options, ...args);
      setData(response);
      setError(null);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fn };
};

export default useFetch;





