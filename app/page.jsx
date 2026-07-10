import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Buy and Sell Plots in Jaipur",
    description: "Discover verified residential, commercial, and industrial plots with PlotPatta.",
    path: "/",
  });
}

import LandingPage from "@/features/home/landing-page";

export default function Page() {
  return <LandingPage />;
}



