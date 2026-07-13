import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Dashboard",
    description: "Explore Dashboard on PlotPatta.",
    path: "/dashboard",
    robots: privateRobots,
  });
}

import ProtectedRoute from "@/components/auth/protected-route";
import MyDashboard from "@/features/dashboard/my-dashboard-page";

export default function Page() {
  return <ProtectedRoute><MyDashboard /></ProtectedRoute>;
}






