import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Sales Panel",
    description: "Explore Sales Panel on PlotPatta.",
    path: "/sales-panel",
    robots: privateRobots,
  });
}

import SalesPage from "@/components/dashboard/SalesPage";

export default function Page() {
  return <SalesPage />;
}





