import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Admin Projectpost",
    description: "Explore Admin Projectpost on PlotPatta.",
    path: "/admin-projectpost",
    robots: privateRobots,
  });
}

import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminDashboard from "@/features/admin/admin-dashboard-page";

export default function Page() {
  return <AdminRoute><AdminDashboard /></AdminRoute>;
}






