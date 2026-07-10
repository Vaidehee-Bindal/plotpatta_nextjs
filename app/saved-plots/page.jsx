import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Saved Plots",
    description: "Explore Saved Plots on PlotPatta.",
    path: "/saved-plots",
    robots: privateRobots,
  });
}

import SavedJobs from "@/features/property/saved-plots-page";

export default function Page() {
  return <SavedJobs />;
}





