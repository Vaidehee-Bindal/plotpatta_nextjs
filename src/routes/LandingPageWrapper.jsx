import { useParams } from "react-router-dom";
import LandingPage from "../views/landing";
import ErrorPage from "../views/ErrorPage";

const validCities = ["jaipur", "kota","ajmer","jodhpur","udaipur"];

const LandingPageWrapper = () => {
  const { city } = useParams();

  // If city exists but is invalid → show 404
  if (city && !validCities.includes(city.toLowerCase())) {
    return <ErrorPage />;
  }

  return <LandingPage />;
};

export default LandingPageWrapper;
