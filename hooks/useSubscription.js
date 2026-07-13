"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/shared/clerk";

import { supabaseUrl } from "@/lib/supabase";

const useSubscription = () => {

  const { getToken } = useAuth();

  const [subscription, setSubscription] =
    useState(null);

  const [userData, setUserData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadSubscription();
  }, []);

  const loadSubscription = async () => {

    try {

      const token = await getToken({
        template: "supabase",
      });

      const data = await fetch(
        `${supabaseUrl}/functions/v1/get-my-subscription`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      ).then((r) => r.json());

      setSubscription(data.subscription);

      setUserData(data.user);

    } catch (error) {


    } finally {

      setLoading(false);

    }
  };

  return {
    subscription,
    userData,
    loading,
    reloadSubscription:
      loadSubscription,
  };
};

export default useSubscription;




