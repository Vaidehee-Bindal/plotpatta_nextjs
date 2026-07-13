import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Admin Panel Payment",
    description: "Explore Admin Panel Payment on PlotPatta.",
    path: "/admin-panel-payment",
    robots: privateRobots,
  });
}

import AdminPanelPayment from "@/features/admin/admin-panel-payment-page";

export default function Page() {
  return <AdminPanelPayment />;
}





