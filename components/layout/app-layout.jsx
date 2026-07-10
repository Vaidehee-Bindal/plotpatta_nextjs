"use client";

import { useLocation } from "@/lib/navigation";
import { useEffect } from "react";
import ReactGA from "react-ga4";

import Navbar from "@/components/ui/Navbar";
import SyncGuestSaves from "@/components/SyncGuestSaves";
import ScrollToTopOnFirstVisit from "@/components/ScrollToTopOnFirstVisit";
import Footer from "@/components/Footer";

const transparentHeaderRoutes = [
  "/",
  "/jaipur",
  "/ajmer",
  "/udaipur",
  "/alwar",
  "/jodhpur",
  "/kota",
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

      <main className={`flex-grow ${hasHeroUnderHeader ? "" : "pt-16 md:pt-20"}`}>
        <SyncGuestSaves />
        {children}
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default AppLayout;
