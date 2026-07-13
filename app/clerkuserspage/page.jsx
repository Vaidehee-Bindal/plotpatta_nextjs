import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Clerkuserspage",
    description: "Explore Clerkuserspage on PlotPatta.",
    path: "/clerkuserspage",
    robots: privateRobots,
  });
}

import { AdminRoute } from "@/components/auth/AdminRoute";
import ClerkUsersPage from "@/features/admin/clerk-users-page";

export default function Page() {
  return <AdminRoute><ClerkUsersPage /></AdminRoute>;
}






