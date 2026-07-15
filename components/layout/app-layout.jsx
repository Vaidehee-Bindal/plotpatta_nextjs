"use client";

import { useLocation } from "@/components/shared/navigation";
import { useEffect } from "react";
import ReactGA from "react-ga4";

import Navbar from "@/components/layout/Navbar";
import SyncGuestSaves from "@/components/shared/SyncGuestSaves";
import ScrollToTopOnFirstVisit from "@/components/shared/ScrollToTopOnFirstVisit";
import Footer from "@/components/layout/Footer";

const transparentHeaderRoutes = [
  "/",
  "/jaipur",
  "/ajmer",
  "/udaipur",
  "/alwar",
  "/jodhpur",
  "/kota",
  "/kishangarh",
  "/services",
  "/about",
  "/blogs",
  "/packages",
];

const AppLayout = ({ children }) => {
  const location = useLocation();

  const hideFooter = location.pathname.startsWith("/dashboard");
  const hasHeroUnderHeader = transparentHeaderRoutes.includes(location.pathname);

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: location.pathname + location.search,
    });
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <ScrollToTopOnFirstVisit />
      <Navbar />

      <main className={`flex-grow ${hasHeroUnderHeader ? "" : "pt-16"}`}>
        <SyncGuestSaves />
        {children}
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default AppLayout;



