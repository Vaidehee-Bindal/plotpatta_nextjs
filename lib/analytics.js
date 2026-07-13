"use client";

import { useEffect } from "react";
import { useLocation } from "@/components/shared/navigation";
import ReactGA from "react-ga4";

export default function Analytics() {
  const location = useLocation();

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: location.pathname,
    });
  }, [location]);

  return null;
}




