import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Plans",
    description: "Explore Plans on PlotPatta.",
    path: "/plans",
  });
}

import PlansSelection from "@/components/PlansSelection";

export default function Page() {
  return <PlansSelection />;
}



