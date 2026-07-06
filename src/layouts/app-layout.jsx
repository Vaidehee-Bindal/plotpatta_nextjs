import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import ReactGA from "react-ga4";

import Navbar from "@/components/ui/Navbar";
import SyncGuestSaves from "@/components/SyncGuestSaves";
import ScrollToTopOnFirstVisit from "@/components/ScrollToTopOnFirstVisit";
import Footer from "@/components/Footer";

const AppLayout = ({ children }) => {
  const location = useLocation();


  // Hide footer on dashboard pages
  const hideFooter = location.pathname.startsWith("/dashboard");

  // Track page views
  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: location.pathname + location.search,
    });
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Scroll to top on first route visit */}
      <ScrollToTopOnFirstVisit />

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow">
        <SyncGuestSaves />
        {children}
      </main>

      {/* Footer */}
      {!hideFooter && <Footer />}
    </div>
  );
};

export default AppLayout;
