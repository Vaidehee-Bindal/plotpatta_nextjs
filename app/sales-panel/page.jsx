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

import SalesPanelPage from "@/features/dashboard/sales-panel-page";

export default function Page() {
  return <SalesPanelPage />;
}






