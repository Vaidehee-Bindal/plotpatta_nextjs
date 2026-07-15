"use client";

import { useParams } from "@/components/shared/navigation";
import LandingPage from "@/features/home/landing-page";
import ErrorPage from "@/features/common/error-page";

const validCities = ["jaipur", "kota", "ajmer", "jodhpur", "udaipur", "kishangarh"];

const LandingPageWrapper = () => {
  const { city } = useParams();

  // If city exists but is invalid → show 404
  if (city && !validCities.includes(city.toLowerCase())) {
    return <ErrorPage />;
  }

  return <LandingPage />;
};

export default LandingPageWrapper;






