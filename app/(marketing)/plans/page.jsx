import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Plans",
    description: "Explore Plans on PlotPatta.",
    path: "/plans",
  });
}

import PlansPage from "@/features/payment/plans-page";

export default function Page() {
  return <PlansPage />;
}




