import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Admin",
    description: "Explore Admin on PlotPatta.",
    path: "/admin",
    robots: privateRobots,
  });
}

import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminPanel from "@/features/admin/admin-panel-page";

export default function Page() {
  return <AdminRoute><AdminPanel /></AdminRoute>;
}






