import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Property",
    description: "Explore Property on PlotPatta.",
    path: "/property",
  });
}

import PropertyListingPage from "@/features/property/property-listing-page";

export default function Page() {
  return <PropertyListingPage />;
}



