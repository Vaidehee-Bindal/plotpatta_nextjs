import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Packages",
    description: "Explore Packages on PlotPatta.",
    path: "/packages",
  });
}

import PackagesPage from "@/features/payment/packages-page";

export default function Page() {
  return <PackagesPage />;
}



